/** Uses the packaged startup script, Chromium and one uninterrupted synthetic session. */
import {chromium} from '@playwright/test'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {resolve} from 'node:path'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {createHash} from 'node:crypto'
if(process.argv.length!==4)throw Error('node routine.mjs project-root output')
const cwd=resolve(process.argv[2]),out=resolve(process.argv[3])
const identity=JSON.parse(await readFile(resolve(cwd,'build/web/build-identity.json'),'utf8'))
if(identity.profile!=='test-only')throw Error('Only the isolated Web build may be used.')
await mkdir(out,{recursive:true})
const report={
  identity,procedureSha256:createHash('sha256').update(await readFile(new URL(import.meta.url))).digest('hex'),
  conditions:{viewport:{width:1366,height:768},deviceScaleFactor:1,locale:'en-US',timezoneId:'Asia/Taipei',colorScheme:'light',reducedMotion:'no-preference'},
  checks:{},errors:[]
}
const port=process.env.REVIEW_PORT||'47793'
const server=spawn(process.execPath,['scripts/start-web.mjs'],{cwd,env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
let browser
try{
  const meta=JSON.parse((await once(server.stdout,'data'))[0].toString())
  if(meta.qualification!=='SYNTHETIC-BACKEND-ONLY')throw Error('Isolated runtime required.')
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
  report.browser=browser.version()
  const page=await browser.newPage(report.conditions)
  page.setDefaultTimeout(7500)
  page.on('pageerror',e=>report.errors.push(e.message))
  const l=s=>page.locator(s),click=s=>l(s).first().click(),esc=()=>page.keyboard.press('Escape')
  const check=(name,value)=>{report.checks[name]=!!value}
  const snap=async name=>{await page.waitForTimeout(240);await page.screenshot({path:resolve(out,'daily-'+name+'.png')})}
  const composer=l('textarea').first()
  const group=name=>click('.group-switch[title="'+name+'"]')
  const channel=name=>click('.channel-row[aria-label^="'+name+'"]')
  await page.goto('http://127.0.0.1:'+port+'/web/')
  await click('.conversation-row[title="Maya Chen"]')
  const draft='Saturday at ten?\n週六十點？'
  await composer.fill(draft)
  await group('Harbor Collective')
  const space='.space-section:nth-of-type(2) button[aria-expanded]'
  await click(space)
  check('collapse',await l(space).first().getAttribute('aria-expanded')==='false')
  await click(space)
  await channel('summer-exhibition')
  await click('.members-header-button')
  await page.getByRole('button',{name:'Your access',exact:true}).click()
  await l('.permission-list').waitFor()
  const permissions=await l('.permission-list > div').allInnerTexts()
  check('can-send',permissions.some(t=>t.includes('Send messages')&&t.includes('Allowed')))
  check('cannot-manage',permissions.some(t=>t.includes('Manage members')&&t.includes('Not allowed')))
  await snap('permissions')
  await esc()
  await click('.rail-bottom button[aria-label="Settings"]')
  await click('.settings-navigation button:has-text("Appearance")')
  await click('.settings-sidebar .list-heading button')
  check('settings-return-to-channel',await l('h1').first().innerText()==='summer-exhibition')
  for(let i=0;i<2;i++){
    await group('Weekend People')
    await l('.group-overview').waitFor()
    check('weekend-'+i,(await l('.group-overview').innerText()).includes('Weekend People'))
    await group('Harbor Collective')
    await channel('announcements')
    await l('.composer-gate.read-only').waitFor()
    check('read-only-'+i,!await l('textarea').count())
  }
  await channel('introductions')
  const dialog=l('[role=dialog]')
  await dialog.waitFor()
  check('consent-before-send',await dialog.locator('.consent-full-copy p').count()===2&&!await l('textarea').count()&&await dialog.locator('.consent-accept').isDisabled())
  await dialog.getByRole('checkbox').check()
  await dialog.locator('.consent-accept').click()
  await composer.fill('Review both warnings')
  check('persistent-reminders',await l('.scope-strip').isVisible()&&await l('.composer-privacy').isVisible())
  for(const q of ['.scope-strip button','.composer-privacy button']){
    await click(q)
    await dialog.waitFor()
    await esc()
    check('return-'+q,await composer.inputValue()==='Review both warnings'&&await composer.isEnabled())
  }
  await click('.organization-rail>.rail-destination')
  await click('.conversation-row[title="Maya Chen"]')
  check('private-draft',await composer.inputValue()===draft)
  await composer.press('Enter')
  await l('.message-row').last().locator('[data-state="send.source-admitted"]').waitFor()
  check('synthetic-source-only',await composer.inputValue()===''&&(await l('.message-row').last().innerText()).includes('週六十點？'))
  await snap('send')
  await click('[aria-label="Open Trust Inspector"]')
  await l('.verification-fact').first().waitFor()
  check('four-facts',await l('.verification-fact').count()===4)
  await esc()
  await composer.fill('synthetic draft to hide')
  await click('.rail-bottom button[aria-label="Security"]')
  await page.getByRole('button',{name:'Lock session',exact:true}).click()
  await l('.lock-cover').waitFor()
  check('lock-hides-workspace',!await l('textarea,.message-row,.conversation-row').count()&&!/Maya Chen|synthetic draft to hide/.test(await l('body').innerText()))
}catch(e){report.errors.push(e.message.replace(/\x1b\[[0-9;]*m/g,'').slice(0,440))}
finally{
  if(browser)await browser.close()
  server.kill()
  console.log(report.checks,report.errors)
  await writeFile(resolve(out,'routine.json'),JSON.stringify(report,null,2)+'\n')
}
if(report.errors.length||Object.values(report.checks).includes(false))process.exitCode=1
