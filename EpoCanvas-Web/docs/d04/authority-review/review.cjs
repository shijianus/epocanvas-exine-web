/** Browser-only checks on the extracted Web build. The product receives no injected
 * internal state. Use the HTTP service shipped in the reviewed package.
 * From its root after npm ci && npm run build, run node docs/d04/authority-review/review.cjs.
 * Use CHROMIUM_PATH when Playwright's default Chromium is unavailable.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const root = process.cwd();
const { chromium } = require(path.join(root, 'node_modules', 'playwright'));
const evidence = fs.mkdtempSync(path.join(require('node:os').tmpdir(),'authority-review-'));
const digest = file=> createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const entries = ['build/web/index.html','build/web/build-identity.json','build/runtime/test-server.mjs',
  ...fs.readdirSync('build/web/assets').filter(n=>/^index-.+\.(js|css)$/.test(n)).map(n=>'build/web/assets/'+n)];
const hashes = Object.fromEntries(entries.map(f=>[f,digest(f)]));
const originPort = Number(process.env.AUTHORITY_PORT || 46517);
const base = 'http://127.0.0.1:'+originPort;
const server = spawn(process.execPath,['scripts/start-web.mjs'],{
  cwd:root, env:{...process.env, PORT:String(originPort)}, stdio:['ignore','pipe','inherit']
});
let browser;
const selected = process.env.AUTHORITY_CASES?.split(',').filter(Boolean);
if(selected)assert(selected.length && selected.every(id=>/^Q(0[1-9]|1[0-3])$/.test(id)));
const result = {
  scope:'桌面 Web · 默认隔离主体及同源合成服务。数据均为内建样本，不调用生产服务。',
  viewport:{width:1440,height:900}, locale:'en-US', timezone:'Asia/Taipei',
  hashes, errors:[], records:[]
};
console.log(evidence);
async function run() {
  const [output] = await Promise.race([
    once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Start failed')})
  ]);
  const {url, ...identity} = JSON.parse(output.toString());
  assert.equal(url,base);
  assert.equal(identity.profile,'test-only');
  assert.equal((await (await fetch(base+'/v1/health')).json()).profile,'synthetic');
  result.runtime=identity;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  result.browser=browser.version();
  const p=await browser.newPage({viewport:result.viewport, locale:result.locale,timezoneId:result.timezone,serviceWorkers:'block'});
  p.setDefaultTimeout(18000);
  p.setDefaultNavigationTimeout(36000);
  await p.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  p.on('pageerror',e=>result.errors.push(e.name));
  p.on('response',r=>{if(r.status()>=400)result.errors.push('HTTP '+r.status()+' '+r.request().resourceType())});
  const l=s=>p.locator(s);
  const btn=(n,r=p)=>r.getByRole('button',{name:n,exact:typeof n==='string'});
  const click=(n,r=p)=>btn(n,r).click();
  const main=l('.workspace-main'), nav=l('.settings-navigation'), rail=l('.organization-rail');
  const d=l('[role=dialog]'), body=l('body'), cm=l('.composer textarea');
  const go=async(query='')=>{await p.goto(base+'/web/'+query);await l('.conversation-row').first().waitFor({timeout:36000})};
  const open=async(area='Security',sub=/^Backup/)=>{await click(area,rail);await click(sub,nav)};
  const esc=async()=>{await p.keyboard.press('Escape');await d.waitFor({state:'detached'})};
  const signout=async()=>{
    await open('Settings',/^Account/);await click(/^Sign out/,main);await click('Sign out',d);await l('.account-entry').waitFor();
  };
  const available=async target=>await target.count()===1&&await target.isVisible()&&await target.isEnabled();
  const recovery=async()=>{await click('Recover account');await click(/^Encrypted backup/)};
  const revoke=async()=>{
    await open('Security',/^Devices/);
    await l('.security-device-row').filter({hasText:/workstation/i}).click();
    await click('Revoke device',main);await d.getByRole('checkbox').check();await click('Confirm revocation',d);
    await l('.lock-cover').waitFor();assert.equal(await l('.message-row').count(),0);
    await click('Unlock session');await rail.waitFor();
  };
  const step=async(id,ids,what,job,query='')=>{
    if(selected && !selected.includes(id))return;
    const row={id,tasks:ids.split(' '),what,facts:{},issues:[]};
    result.records.push(row);
    const note=(key,value)=>{row.facts[key]=value;return value};
    const issue=(message)=>row.issues.push(message);
    try{
      await go(query);
      await job(note,issue);
      await p.waitForTimeout(260);
      assert.match(await body.innerText(),/TEST ONLY|BLOCKED_BY_R29/);
      assert.equal(await l('input[type=password],input[type=file]').count(),0);
      const hasSensitive=await l('.security-word-ceremony,.synthetic-word-view,.synthetic-quiz').count();
      assert.equal(hasSensitive,0);
      assert(!/DEMO-WORD-\d+/.test(await body.innerText()));
      const image=id+'.jpg';
      await p.screenshot({path:path.join(evidence,image),type:'jpeg',quality:84});
      row.image=image;
      row.status=row.issues.length?'issue':'observed';
    }catch(e){
      row.status='incomplete';
      row.error=e.name;
      console.error(id,e.name,e.stack?.split('\n').find(v=>v.includes('review.cjs:')));
    }
    console.log(id,row.status);
  };

  await step('Q13','A07 S01 P05','同源隔离服务中暂缓一次锁定请求，核查等待期间是否已经撤下受保护内容。',async(note,issue)=>{
    await open('Security',/^Overview/);
    await btn('Lock session',main).waitFor();
    let intercepted, seen=false;
    const waiting=new Promise(resolve=>{intercepted=resolve});
    let resume;
    const resumed=new Promise(resolve=>{resume=resolve});
    const pattern=base+'/v1/sessions/*/intents';
    await p.route(pattern,async r=>{seen=true;intercepted();await resumed;await r.continue()},{times:1});
    try{
      await click('Lock session',main);
      await Promise.race([waiting,p.waitForTimeout(8000)]);
      await p.waitForTimeout(180);
      assert(note('intent_paused',seen));
      const exposed=note('context_exposed_while_waiting',await l('.conversation-row:visible,.organization-rail:visible,.security-trust-row:visible,.message-row:visible').count()>0);
      if(exposed)issue('同源服务等待响应时仍显示账号及安全内容，遮蔽与网络完成存在依赖。');
      if(note('premature_unlock',await available(btn('Unlock session'))))issue('尚未取得锁定结果即允许解锁。');
      await p.screenshot({path:path.join(evidence,'Q13-pending.jpg'),type:'jpeg',quality:82});
    }finally{resume()}
    await l('.lock-cover').waitFor();await btn('Unlock session').waitFor();
  },'?backend=service');
  await step('Q01','A01 A03 A06 R03','先核对合成账号的临时托管资格，登出后再走备份恢复入口。',async(note,issue)=>{
    await open();await click(/^Server-hosted/,main);
    await click('Check eligibility',d);await p.waitForTimeout(300);
    note('local_prerequisites_only',/Met · synthetic only/.test(await d.innerText()));
    note('before_signout_account_eligible',/Eligible · synthetic/.test(await d.innerText()));
    note('server_not_supplied',/Server eligibility\s+Not supplied/.test(await d.innerText()));
    await esc();await signout();
    assert.equal(await l('.message-row,.conversation-row').count(),0);
    assert(!(await body.innerText()).includes('Alex Lin'));
    await click('Recover account');
    const target=btn(/^Encrypted backup/);
    if(note('backup_available_signed_out',await available(target)))await target.click();
    await p.waitForTimeout(250);
    if(note('eligible_after_signout',/Eligible · synthetic|Met · synthetic only/.test(await body.innerText())))
      issue('登出后仍展示原主体的合成托管资格。');
    note('verify_enabled_after_signout',await available(btn('Verify backup')));
  });
  await step('Q02','A07 R01 R02','备份检查开始后锁定，解锁并重访，等候超过原检查周期。',async(note,issue)=>{
    await open();await click('Verify backup');
    await p.getByText('Checking backup',{exact:true}).first().waitFor();
    await click(/^Overview/,nav);await click('Lock session');await l('.lock-cover').waitFor();
    assert.equal(await l('.security-workspace').count(),0);
    await click('Unlock session');await open();
    await p.waitForTimeout(4350);
    const busy=note('still_checking',/Checking backup/.test(await main.innerText()));
    const retry=note('retry_available',await available(btn(/^(Verify backup|Check again|Retry)/,main)));
    if(busy&&!retry)issue('锁定中断备份检查后，解锁仍停留在检查中且不能重试。');
  });
  await step('Q03','A04 A07 S03 S04 R03','撤销当前设备，再本机解锁，检查临时托管资格查询与设备配对入口。',async(note,issue)=>{
    await revoke();await open();
    if(await available(btn(/^Server-hosted/,main))){
      await click(/^Server-hosted/,main);
      if(await available(btn('Check eligibility',d)))await click('Check eligibility',d);
      await p.waitForTimeout(350);
      if(note('eligible_after_revoke',/Eligible · synthetic|Met · synthetic only/.test(await d.innerText())))
        issue('已撤销的主体在本机解锁后仍取得新的账号托管资格判断。');
      await esc();
    }
    if(await available(btn(/^Link a device/,nav)))await click(/^Link a device/,nav);
    if(await available(btn('Start linking',main)))await click('Start linking',main);
    await p.waitForTimeout(520);
    if(note('pair_started_after_revoke',await available(btn('Continue synthetic comparison')))){
      await click('Continue synthetic comparison');
      if(await available(btn('Transfer to this device')))await click('Transfer to this device');
      if(note('can_activate_from_revoked_source',await available(btn('Activate this new device'))))
        issue('撤销后仍可从原工作站进行合成配对及移转，没有验证新的合格来源。');
    }
  });
  await step('Q04','A04 A05 A06 R03','进入配对倒数后核查当前主体可见的其他入口。',async(note,issue)=>{
    await open('Security',/^Link a device/);await click('Start linking',main);
    await l('.security-pairing-expiry').waitFor();
    assert.equal(await l('.conversation-row,.message-row').count(),0);
    if(note('create_enabled_while_pairing',await available(btn('Create identity'))))issue('配对引导会话仍能进入创建身份。');
    if(note('recover_enabled_while_pairing',await available(btn('Recover account')))){
      await click('Recover account');
      if(await available(btn(/^Encrypted backup/)))await click(/^Encrypted backup/);
      if(await available(btn(/^Server-hosted/))){
        await click(/^Server-hosted/);
        if(await available(btn('Check eligibility',d)))await click('Check eligibility',d);
        await p.waitForTimeout(350);
        if(note('bootstrap_grants_shbf_result',/Eligible · synthetic|Met · synthetic only/.test(await d.innerText())))
          issue('配对引导会话仍能进行非配对的账号资格查询。');
      }
    }
  });
  await step('Q05','R04 A06','普通 Web 查看受管恢复的资格说明与受保护输入限制。',async(note,issue)=>{
    await open('Security',/^Managed recovery/);
    const txt=await main.innerText();
    assert.match(txt,/separate|profile|qualified/i);
    assert.match(txt,/unavailable|not available|cannot/i);
    note('managed_form_inputs',await main.locator('input,textarea').count());
    if(await main.locator('input,textarea').count())issue('普通 Web 出现受管恢复输入。');
    await open('Settings',/^Account/);await click('Account recovery',main);await click(/^Recovery key/,main);
    await d.waitFor();assert.equal(await d.locator('input,textarea').count(),0);
  });
  await step('Q06','R05','打开无效标签的复看仪式，切换到安全总览再返回。',async(note,issue)=>{
    await open('Security',/^Recovery key/);await click('Review recovery words',main);
    await l('.security-word-ceremony').waitFor();await click(/^Overview/,nav);
    assert.equal(await l('.security-word-ceremony').count(),0);
    await click(/^Recovery key/,nav);await p.waitForTimeout(300);
    if(note('review_reappeared_without_new_action',await l('.security-word-ceremony').count()!==0)){
      issue('重新进入时未重新核对便显示标签。');await click('Close and clear');
    }
  });
  await step('Q07','E01 E02 E03 P05','生产连接被拒，浏览器不收集真实凭证。',async(note)=>{
    await p.goto(base+'/web/?backend=production');
    await l('.startup-message [role=alert]').waitFor();
    note('blocked',/BLOCKED_BY_R29/.test(await body.innerText()));assert.match(await body.innerText(),/BLOCKED_BY_R29/);
  });
  await step('Q08','P05 P06 M06','在同源隔离服务发送一条消息，只核对来源接纳，检查连接和发行信息。',async(note)=>{
    await cm.fill('Isolated review · station');await cm.press('Enter');
    await l('.message-row').last().locator('[data-state="send.source-admitted"]').waitFor();
    await open('Settings',/^Connection/);assert.match(await main.innerText(),/service/i);
    await click(/^About/,nav);note('client_information',/EpoCanvas/.test(await main.innerText()));
    assert.match(await main.innerText(),/EpoCanvas/);
  },'?backend=service');
  await step('Q09','M02 M04 M09 X01','检索获准联系人，打开私聊，置顶后复查菜单并引用，检查输入未夹带原文。',async(note)=>{
    await click('New private chat');await d.locator('input[type=search]').fill('Iris');
    await d.locator('.contact-directory button').first().click();
    await l('.conversation-header h1').filter({hasText:'Iris Wu'}).waitFor();
    const menu=l('.header-actions .action-menu>button');
    await menu.click();await p.getByRole('menuitem',{name:'Pin conversation'}).click();
    await menu.click();await p.getByRole('menuitem',{name:'Unpin conversation'}).waitFor();
    await p.getByRole('menuitem',{name:'Conversation details'}).click();await d.waitFor();await esc();
    await cm.fill('保留草稿');const reply=l('.message-row').last().locator('.reply-action');await reply.focus();await reply.press('Enter');
    await l('[data-testid=readonly-quote]').waitFor();assert.equal(await cm.inputValue(),'保留草稿');
    note('quote_editors',await l('[data-testid=readonly-quote] textarea,[data-testid=readonly-quote] input').count());
  });
  await step('Q10','G01 G05','打开仅可发现、未加入的 open-call。检查隐藏频道名称、正文、输入和成员投影。',async(note,issue)=>{
    await click('Open Group Harbor Collective',rail);
    await l('.channel-row').filter({hasText:'open-call'}).first().click();await p.waitForTimeout(300);
    assert(!(await body.innerText()).includes('PRIVATE-BOARD-METADATA'));
    const extra=note('rows_or_composer',await l('.message-row,.composer textarea,.member-list').count());
    if(extra)issue('目录条目打开后可见消息、成员或发送框。');
    note('disclosure_open',await l('.consent-full-copy').count());
  });
  await step('Q11','F01 F04','确认明文导出前的警告，取消并核对没有发生浏览器下载。',async(note)=>{
    let downloaded=false;
    const listener=()=>{downloaded=true};
    p.on('download',listener);
    try{
      await click('Open attachment');await click('Download synthetic attachment');
      await btn('Export file').click({timeout:30000});await btn('Cancel export').waitFor();
      assert.match(await main.innerText(),/plaintext/i);
      await click('Cancel export');await p.waitForTimeout(300);
      note('downloaded',downloaded);assert(!downloaded);
      assert.equal(await btn('Download synthetic export pair').count(),0);
    }finally{p.off('download',listener)}
  });
  await step('Q12','A01 A03 A05','登出，另开空白身份演练，核对不含原私聊、真实凭证或私人文件入口。',async(note)=>{
    await signout();await click('Create identity');await p.getByText('Start identity practice',{exact:true}).click();
    await btn('Create recovery words').waitFor();
    note('old_history_count',await l('.message-row,.conversation-row').count());assert.equal(await l('.message-row,.conversation-row').count(),0);
    assert(!/Maya Chen/.test(await body.innerText()));
  });

  for(const [file,hash] of Object.entries(hashes))assert.equal(digest(file),hash,'Build changed while reviewing');
  fs.writeFileSync(path.join(evidence,'observations.json'),JSON.stringify(result,null,2)+'\n');
  if(result.records.some(r=>r.status==='incomplete')||result.errors.length)process.exitCode=1;
  else if(result.records.some(r=>r.status==='issue'))process.exitCode=2;
}
run().catch(e=>{console.error(e.message);process.exitCode=1}).finally(async()=>{
  await browser?.close();server.kill();
});
