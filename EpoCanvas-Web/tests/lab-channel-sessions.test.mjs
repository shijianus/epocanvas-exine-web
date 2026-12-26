import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { ledger } from '../scripts/lab-ledger.mjs';
import { channelSessions, channelScope } from '../scripts/lab-channel-sessions.mjs';

function fixture(t) {
  const base = mkdtempSync(join(tmpdir(), 'epo-channel-session-'));
  const root = join(base, 'service'), witness = join(base, 'witness');
  let now = Date.now();
  const log = ledger(root, witness);
  let service = channelSessions(root, log, {clock: () => now});
  t.after(() => { service.close(); log.close(); rmSync(base, {recursive: true, force: true}); });
  const act = (actor, data, room = 'standard:meet', operation = randomUUID(), version) => service.handle(actor, {room, action:'action', data, operation, version});
  const read = (actor, room = 'standard:meet') => service.handle(actor, {room, action:'snapshot'});
  const claim = (actor, slot = 1) => {
    const operation = randomUUID();
    act(actor, {action:'room.claim',slot,title:actor + ' session',mode:'voice'}, 'standard:meet', operation);
    return operation;
  };
  return {root, log, act, read, claim,
    get service() {return service;},
    advance(ms) {now += ms; service.sweep();},
    now: () => now,
    restart() {service.close(); service = channelSessions(root, log, {clock: () => now});},
  };
}
const status = (fn, expected) => assert.throws(fn, value => value === expected);

test('atomic slot lease, server invitations and transcript projection', t => {
  const f = fixture(t), id = f.claim('alex');
  status(() => f.claim('maya'), 409);
  status(() => f.act('maya', {action:'room.join', id}), 403);
  f.act('alex', {action:'room.invite', id, member:'maya'});
  f.act('maya', {action:'room.join', id});
  f.act('alex', {action:'room.send', id, text:'Only admitted participants receive this transcript.'});
  assert.deepEqual(f.read('maya').view.rooms[0].current, ['alex','maya']);
  assert.equal(f.read('maya').view.rooms[0].messages.length, 1);
  assert.equal(f.read('grace').view.rooms[0].messages.length, 0);
  status(() => f.act('grace', {action:'room.invite', id, member:'grace'}), 403);
  status(() => f.act('alex', {action:'room.invite', id, member:'unknown'}), 403);
});

test('separate room IDs fence admission even within the same parent', t => {
  const f = fixture(t), first = f.claim('alex', 1), second = f.claim('grace', 2);
  const a = f.service.admitted('alex', 'standard:meet', first, true);
  const g = f.service.admitted('grace', 'standard:meet', second, true);
  assert.notEqual(a.scope, g.scope);
  status(() => f.service.admitted('alex', 'standard:meet', second, true), 403);
  status(() => f.service.admitted('grace', 'standard:meet', first, true), 403);
  status(() => f.service.admitted('alex', 'standard:events', first, true), 403);
  status(() => f.service.admitted('alex', 'standard:meet', 'forged', true), 403);
  status(() => f.read('alex', 'standard:unknown'), 403);
});

test('last departure clears slot; new occupants cannot inherit old invitations or history', t => {
  const f = fixture(t), old = f.claim('alex');
  f.act('alex', {action:'room.invite', id:old, member:'maya'});
  f.act('maya', {action:'room.join', id:old});
  f.act('alex', {action:'room.send', id:old, text:'Retained for these two participants.'});
  f.act('alex', {action:'room.leave', id:old});
  f.act('maya', {action:'room.leave', id:old});
  assert.equal(f.read('alex').view.rooms.length, 0);
  assert.equal(f.read('alex').view.ownHistory[0].messages.length, 1);
  assert.equal(f.read('grace').view.ownHistory.length, 0);
  const next = f.claim('grace');
  assert.notEqual(next, old);
  assert.equal(f.read('grace').view.rooms[0].messages.length, 0);
  status(() => f.act('maya', {action:'room.join', id:next}), 403);
  status(() => f.act('maya', {action:'room.join', id:old}), 409);
});

test('channel administration cannot read a session it never attended', t => {
  const f = fixture(t), id = f.claim('grace');
  const scope = channelScope('standard:meet', id);
  f.log.append(scope, 'grace', 'join', 'audio', 'a'.repeat(24));
  f.act('alex', {action:'room.end', id});
  assert.equal(f.service.history('grace', scope).length, 1);
  status(() => f.service.history('alex', scope), 403);
  assert.equal(f.read('alex').view.ownHistory.length, 0);
});

test('expired lease and restart retire current membership without erasing participant history', t => {
  const f = fixture(t), first = f.claim('alex');
  f.act('alex', {action:'room.send', id:first, text:'Retained on timeout.'});
  f.advance(18001);
  assert.equal(f.read('alex').view.rooms.length, 0);
  status(() => f.service.admitted('alex', 'standard:meet', first, true), 403);
  const next = f.claim('alex');
  f.act('alex', {action:'room.send', id:next, text:'Retained on service restart.'});
  f.restart();
  const view = f.read('alex').view;
  assert.equal(view.rooms.length, 0);
  assert.equal(view.ownHistory.length, 2);
  assert.equal(view.ownHistory[1].messages[0].text, 'Retained on service restart.');
});

test('scheduled event starts on server time and RSVP alone grants no session admission', t => {
  const f = fixture(t), operation = randomUUID(), parent = 'standard:events';
  f.act('grace', {action:'event.create',title:'Review',description:'Synthetic event',startsAt:f.now()+60000,mode:'video',duration:5}, parent, operation);
  f.act('maya', {action:'event.rsvp',id:operation}, parent);
  status(() => f.service.admitted('maya', parent, 'event-'+operation, true), 403);
  f.advance(60001);
  const session = f.read('maya', parent).view.rooms[0];
  assert.equal(session.id, 'event-'+operation);
  assert.deepEqual(session.current, []);
  f.act('maya', {action:'room.join',id:session.id}, parent);
  assert.equal(f.service.admitted('maya', parent, session.id, true).mode, 'video');
  f.act('grace', {action:'event.end',id:operation}, parent);
  status(() => f.service.admitted('maya', parent, session.id, true), 403);
  assert.equal(f.read('maya', parent).view.ownHistory.length, 1);
});

test('write permission is independent of CONNECT; revocation retires and restore never silently rejoins', t => {
  const f = fixture(t), id = f.claim('maya');
  f.act('alex', {action:'policy.update',diff:{'maya:send_messages':false}});
  assert.equal(f.read('maya').canWrite, false);
  assert.equal(f.service.admitted('maya', 'standard:meet', id, true).mode, 'voice');
  status(() => f.act('maya', {action:'room.send',id,text:'Denied'}), 403);
  f.act('alex', {action:'policy.update',diff:{'maya:CONNECT':false}});
  status(() => f.service.admitted('maya', 'standard:meet', id, true), 403);
  f.act('alex', {action:'policy.update',diff:{'maya:CONNECT':true}});
  status(() => f.service.admitted('maya', 'standard:meet', id, true), 403);
  f.act('alex', {action:'member.remove',member:'maya'});
  status(() => f.read('maya'), 403);
  f.act('alex', {action:'member.add',member:'maya'});
  assert.equal(f.read('maya').view.rooms.length, 0);
  status(() => f.act('maya', {action:'policy.update',diff:{'maya:CONNECT':true}}), 403);
});

test('event playback is server shared and requires current participation plus STREAM', t => {
  const f = fixture(t), id = randomUUID(), parent = 'standard:events';
  f.act('grace', {action:'event.create',title:'Watch review',description:'Shared playback state',startsAt:f.now()+60000,mode:'watch',duration:5}, parent, id);
  f.act('grace', {action:'event.start',id}, parent);
  const session = 'event-'+id;
  f.act('alex', {action:'room.join',id:session}, parent);
  f.act('maya', {action:'room.join',id:session}, parent);
  status(() => f.act('grace', {action:'room.playback',id:session,playing:true,position:42}, parent),403);
  f.act('alex', {action:'room.playback',id:session,playing:true,position:42}, parent);
  const playback = f.read('maya',parent).view.rooms[0].playback;
  assert.equal(playback.position,42);
  assert.equal(playback.playing,true);
  assert.equal(playback.by,'alex');
  f.act('alex', {action:'policy.update',diff:{'maya:STREAM':false}}, parent);
  status(() => f.act('maya', {action:'room.playback',id:session,playing:false,position:5}, parent),403);
  assert.deepEqual(f.read('alex',parent).view.rooms[0].playback,playback);
  f.act('alex', {action:'policy.update',diff:{'maya:STREAM':null}}, parent);
  f.act('maya', {action:'room.playback',id:session,playing:false,position:50}, parent);
  assert.equal(f.read('alex',parent).view.rooms[0].playback.by,'maya');
  f.act('maya', {action:'room.leave',id:session}, parent);
  status(() => f.act('maya', {action:'room.playback',id:session,playing:true,position:70}, parent),403);
  status(() => f.service.admitted('alex',parent,session,true),403);
});

test('original operation is idempotent, with conflicting replay and stale versions rejected', t => {
  const f = fixture(t), operation = randomUUID(), data = {action:'room.claim',slot:1,title:'One operation',mode:'voice'};
  const before = f.read('alex').version;
  const first = f.act('alex',data,'standard:meet',operation,before);
  const replay = f.act('alex',data,'standard:meet',operation,before);
  assert.equal(replay.version, first.version);
  assert.equal(replay.view.rooms.length, 1);
  status(() => f.act('alex',{...data,title:'Changed'},'standard:meet',operation),409);
  status(() => f.act('maya',{action:'room.claim',slot:2,title:'Stale',mode:'voice'},'standard:meet',randomUUID(),before),409);
});

test('administrator view self-revocation is rejected before any state or receipt is committed', t => {
  const f = fixture(t);
  for (const parent of ['standard:meet','standard:events']) {
    const before = f.read('alex',parent);
    const receipts = [...f.log.verify().values()].flat().length;
    for (const diff of [
      {'alex:VIEW_CHANNEL':false},
      {'default:VIEW_CHANNEL':false},
      {'ban:alex':true},
      {'default:VIEW_CHANNEL':false,'alex:VIEW_CHANNEL':null},
      {'alex:VIEW_CHANNEL':false,'maya:VIEW_CHANNEL':false},
    ]) {
      assert.throws(() => f.act('alex',{action:'policy.update',diff},parent), error =>
        error.status === 409 && error.code === 'admin-view-required');
      assert.deepEqual(f.read('alex',parent),before);
      assert.equal([...f.log.verify().values()].flat().length,receipts);
      assert.equal(f.read('maya',parent).actor,'maya');
    }
  }
});

test('default view denial is allowed with explicit administrator access and still revokes other members', t => {
  const f = fixture(t), id = f.claim('maya');
  f.act('alex',{action:'policy.update',diff:{'default:VIEW_CHANNEL':false,'alex:VIEW_CHANNEL':true}});
  status(() => f.read('maya'),403);
  status(() => f.service.admitted('maya','standard:meet',id,true),403);
  const before = f.read('alex'), receipts = [...f.log.verify().values()].flat().length;
  assert.equal(before.view.rooms.length,0);
  assert.throws(() => f.act('alex',{action:'policy.update',diff:{'alex:VIEW_CHANNEL':null}}), error =>
    error.status === 409 && error.code === 'admin-view-required');
  assert.deepEqual(f.read('alex'),before);
  assert.equal([...f.log.verify().values()].flat().length,receipts);
  f.act('alex',{action:'policy.update',diff:{'maya:VIEW_CHANNEL':true}});
  assert.equal(f.read('maya').view.rooms.length,0);
  f.act('alex',{action:'policy.update',diff:{'maya:VIEW_CHANNEL':false}});
  status(() => f.read('maya'),403);
  assert.equal(f.read('alex').actor,'alex');
});

test('durable action bodies require their retained signed receipt and fail closed on altered storage', t => {
  const f = fixture(t), id = f.claim('alex');
  f.act('alex', {action:'room.send',id,text:'Original body'});
  const db = new DatabaseSync(join(f.root,'channel-sessions.db'));
  assert.throws(() => db.exec('UPDATE channel_events SET body=body'));
  db.exec('DROP TRIGGER channel_stable');
  db.exec("UPDATE channel_events SET body=replace(body,'Original body','Changed body')");
  db.close();
  status(() => f.read('alex'),503);
  status(() => f.act('alex',{action:'room.send',id,text:'After corruption'}),503);
});
