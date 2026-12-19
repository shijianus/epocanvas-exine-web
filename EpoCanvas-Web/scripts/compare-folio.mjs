import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {setTimeout as pause} from 'node:timers/promises';
const dest='evidence/comparison/'+(process.argv[3]||'D04');
fs.mkdirSync(dest,{recursive:true});
const port=process.env.WEB_VERIFY_PORT||'4261', base='http://127.0.0.1:'+port;
const app=spawn(process.execPath,['scripts/start-web.mjs'],{cwd:process.argv[2]||'.',env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']});
const log={screens:[],errors:[],checks:[]};
let browser;
try{
 const startup=await Promise.race([once(app.stdout,'data'),once(app,'exit').then(()=>{throw Error('Server did not start')})]);
 log.runtime=JSON.parse(String(startup[0]));
 assert.equal((await (await fetch(base+'/v1/health')).json()).profile,'synthetic');
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 log.browser=browser.version();
 const p=await browser.newPage({viewport:{width:1366,height:768},locale:'en-US',timezoneId:'Asia/Taipei'});
 p.setDefaultTimeout(18000);
 p.on('pageerror',e=>log.errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)log.errors.push(r.status()+' '+new URL(r.url()).pathname)});
 const l=s=>p.locator(s), b=name=>p.getByRole('button',{name,exact:true}), click=name=>b(name).first().click();
 const snap=async(name)=>{
  await pause(275);
  const missing=await p.evaluate(()=>[...document.querySelectorAll('.icon use')].filter(el=>el.closest('svg').getBoundingClientRect().width>0&&(!el.getBBox().width&&!el.getBBox().height)).map(e=>e.getAttribute('href')));
  assert.deepEqual(missing,[],name+' missing artwork '+missing.join());
  assert.match(await l('.demo-boundary:visible,.modal-environment:visible').last().innerText(),/TEST ONLY[\s\S]*(Synthetic data|合成資料)/i);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await p.screenshot({path:dest+'/'+name+'.png'});
  log.screens.push([name,p.viewportSize()]);console.log(name);
 };
 const go=async(query='')=>{await p.goto(base+'/web/'+query);await l('.conversation-row').first().waitFor();};
 const channel=async name=>l('.channel-row').filter({hasText:name}).first().click();
 const tab=async n=>l('.settings-navigation button').filter({hasText:n}).first().click();
 const theme=async name=>l('.appearance-choice').filter({has:l('input[value="'+name+'"]')}).click();
 const cm=l(".composer textarea");
 const accepted=async()=>l('.message-row').last().locator('[data-state="send.source-admitted"]').waitFor();
 await go();
 await snap('private');await click('Open Group Harbor Collective');await snap('group');
 await channel('website-refresh');await snap('channel');await channel('announcements');await snap('readonly');
 await click('Settings');await snap('general');await tab('Appearance');await snap('appearance');
 await theme('dark');await snap('dark');await theme('contrast');await snap('contrast');await theme('light');
 for(const n of ['Accessibility','Account','Connection','About']){await tab(n);await snap(n.toLowerCase());}
 await click('Security');await snap('security');await tab('Devices');await snap('devices');await l('.security-device-row').filter({hasText:'Pixel'}).click();await snap('device');
 await p.setViewportSize({width:390,height:844});await snap('phone-device');
 await go();await l('.conversation-row').first().click();await snap('phone');
 assert.deepEqual(log.errors,[]);fs.writeFileSync(dest+'/run.json',JSON.stringify(log,null,2));
}finally{await browser?.close();app.kill()}
