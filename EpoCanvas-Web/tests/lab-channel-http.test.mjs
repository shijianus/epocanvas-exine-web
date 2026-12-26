// Native process/API admission and packet routing. Payload bytes are transport
// fixtures; this test does not claim microphone, camera or decoder evidence.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';

test('authenticated native service fences media, history, revocation and reconnect by channel session', {timeout:20000}, async () => {
  const temporary = mkdtempSync(join(tmpdir(),'epo-channel-http-'));
  const reservation = createServer().listen(0,'127.0.0.1');
  await once(reservation,'listening');
  const port = reservation.address().port;
  await new Promise(resolve=>reservation.close(resolve));
  const origin = 'http://127.0.0.1:'+port;
  let process, keys = {};
  async function api(actor, data, status = 200, directKey) {
    const result = await fetch(origin+'/lab',{method:'POST',headers:{origin,authorization:directKey ?? keys[actor] ?? '', 'content-type':'application/json'},body:JSON.stringify(data)});
    assert.equal(result.status,status, data.op+' '+(data.data?.action || data.action || '')+' expected '+status);
    return result.json();
  }
  async function start() {
    process = spawn(globalThis.process.execPath,['scripts/lab.mjs'],{
      env:{...globalThis.process.env,PORT:String(port),EPO_LAB_DIR:join(temporary,'service'),EPO_LAB_WITNESS:join(temporary,'witness')},stdio:['ignore','pipe','pipe'],
    });
    let errors=''; process.stderr.on('data',b=>errors+=b);
    keys={};
    for await (const line of createInterface({input:process.stdout})) {
      const [actor,url] = line.split(' ');
      if(!['alex','maya','grace'].includes(actor))continue;
      keys[actor]=(await api('',{op:'enter',key:url.split('#lab=')[1]})).key;
      if(Object.keys(keys).length===3)return;
    }
    throw Error('Service did not start: '+errors);
  }
  async function stop() {
    const done=once(process,'exit');process.kill();await done;process=null;
  }
  const action = (actor,data,room='standard:meet',status=200,operation=randomUUID()) => api(actor,{op:'channel',room,action:'action',operation,data},status);
  const snapshot = actor=>api(actor,{op:'channel',room:'standard:meet',action:'snapshot'});
  const poll = actor=>api(actor,{op:'poll'});
  try {
    await start();
    const initial = await snapshot('alex');
    const refused = await action('alex',{action:'policy.update',diff:{'default:VIEW_CHANNEL':false}},'standard:meet',409);
    assert.equal(refused.code,'admin-view-required');
    assert.deepEqual(await snapshot('alex'),initial);
    const first=randomUUID(),second=randomUUID(),parent='standard:meet';
    await action('alex',{action:'room.claim',slot:1,title:'First native room',mode:'video'},parent,200,first);
    await action('maya',{action:'room.claim',slot:1,title:'Conflict',mode:'video'},parent,409);
    await api('maya',{op:'join',room:parent,session:first},403);
    await api('alex',{op:'join',room:'standard:unknown',session:first},403);
    await action('alex',{action:'room.invite',id:first,member:'maya'});
    await action('maya',{action:'room.join',id:first});
    const alex=await api('alex',{op:'join',room:parent,session:first,video:true});
    const maya=await api('maya',{op:'join',room:parent,session:first,video:true});
    assert.equal(alex.callId,maya.callId);assert.notEqual(alex.nonce,maya.nonce);
    await action('grace',{action:'room.claim',slot:2,title:'Second native room',mode:'video'},parent,200,second);
    const grace=await api('grace',{op:'join',room:parent,session:second,video:true});
    assert.notEqual(alex.room,grace.room);assert.notEqual(alex.callId,grace.callId);
    assert.deepEqual((await poll('alex')).peers.map(p=>p.id),['maya']);
    assert.deepEqual((await poll('grace')).peers,[]);
    await api('alex',{op:'media',room:alex.room,nonce:alex.nonce,audio:false,video:true,screen:false});
    await api('alex',{op:'packets',room:alex.room,nonce:alex.nonce,targets:[maya.nonce,grace.nonce],batch:[{kind:'video',type:'key',ts:1,data:'c2Vzc2lvbi1pc29sYXRpb24='}]});
    assert.equal((await poll('maya')).packets.length,1);
    assert.equal((await poll('grace')).packets.length,0);
    await api('grace',{op:'history',room:alex.room},403);
    assert.ok((await api('maya',{op:'history',room:alex.room})).length>=3);
    await action('alex',{action:'room.send',id:first,text:'Server retained session text'});
    assert.equal((await snapshot('maya')).view.rooms.find(r=>r.id===first).messages.length,1);
    assert.equal((await snapshot('grace')).view.rooms.find(r=>r.id===first).messages.length,0);
    await action('alex',{action:'policy.update',diff:{'maya:CONNECT':false}});
    assert.equal((await poll('maya')).nonce,undefined);
    assert.deepEqual((await poll('alex')).peers,[]);
    await action('alex',{action:'policy.update',diff:{'maya:CONNECT':true}});
    await api('maya',{op:'join',room:parent,session:first},403);
    await action('maya',{action:'room.join',id:first},parent,403);
    await action('alex',{action:'room.invite',id:first,member:'maya'});
    await action('maya',{action:'room.join',id:first});
    const rejoined=await api('maya',{op:'join',room:parent,session:first});
    assert.notEqual(rejoined.nonce,maya.nonce);
    await api('maya',{op:'media',room:maya.room,nonce:maya.nonce,audio:true,video:false,screen:false},403);
    await action('alex',{action:'room.end',id:first});
    assert.equal((await poll('alex')).nonce,undefined);
    assert.equal((await poll('maya')).nonce,undefined);
    assert.equal((await poll('grace')).nonce,grace.nonce);
    await api('alex',{op:'packets',room:alex.room,nonce:alex.nonce,targets:[rejoined.nonce],batch:[]},403);
    const history=(await snapshot('maya')).view.ownHistory.find(r=>r.id===first);
    assert.equal(history.messages[0].text,'Server retained session text');
    assert.equal((await snapshot('grace')).view.ownHistory.length,0);
    const oldKey=keys.alex;
    await stop();await start();
    await api('alex',{op:'history',room:alex.room},403,oldKey);
    assert.equal((await snapshot('grace')).view.rooms.length,0);
    assert.ok((await snapshot('grace')).view.ownHistory.find(r=>r.id===second));
    const frames=await api('maya',{op:'history',room:alex.room});
    assert.ok(frames.every(frame=>frame.room===alex.room&&frame.signature));
    await api('grace',{op:'history',room:alex.room},403);
  } finally {
    if(process&&process.exitCode===null)await stop();
    rmSync(temporary,{recursive:true,force:true});
  }
});
