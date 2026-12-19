/**
 * D04 independent paired review. Pass the path to either compiled build/web
 * and a new output directory. Uses only visible controls and synthetic text.
 */
import {chromium} from '@playwright/test'
import {createServer} from 'node:http'
import {once} from 'node:events'
import {readFile,writeFile,mkdir,realpath} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'

if(process.argv.length!==4)throw Error('node review.mjs path/to/build/web output')
const root=await realpath(process.argv[2]), output=resolve(process.argv[3])
const identity=JSON.parse(await readFile(resolve(root,'build-identity.json'),'utf8'))
if(identity.profile!=='test-only')throw Error('This review only supports isolated Web builds.')
const hash=async f=>createHash('sha256').update(await readFile(f)).digest('hex')
const report={
  identity,entrySha256:await hash(resolve(root,'index.html')),
  procedureSha256:await hash(fileURLToPath(import.meta.url)),
  fixture:'Fresh isolated client per viewport, Alex Lin / Maya Chen / Harbor Collective, default synthetic seed',
  conditions:{locale:'en-US',timezoneId:'Asia/Taipei',colorScheme:'light',deviceScaleFactor:1,reducedMotion:'no-preference'},
  browser:'', runs:[],errors:[]
}
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json','.woff2':'font/woff2'}
const http=createServer(async(req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/web\//,'/')
    const file=await realpath(resolve(root,path==='/'?'index.html':'.'+path))
    if(!file.startsWith(root+sep)||req.method!=='GET')throw Error()
    const content=await readFile(file)
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'}).end(content)
  }catch{res.writeHead(404).end()}
})
await mkdir(output,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
report.browser='Chromium '+browser.version()
http.listen(0,'127.0.0.1')
await once(http,'listening')
const url='http://127.0.0.1:'+http.address().port+'/web/'
async function run(width,height){
  const id=width+'x'+height, narrow=width<=768
  const p=await browser.newPage({...report.conditions,viewport:{width,height},isMobile:narrow,hasTouch:narrow})
  const row={id,touch:narrow,checks:{},observations:{}}
  report.runs.push(row)
  p.setDefaultTimeout(7000)
  p.on('pageerror',e=>report.errors.push([id,e.message]))
  p.on('response',r=>{if(r.status()>=400)report.errors.push([id,r.status(),new URL(r.url()).pathname])})
  const first=q=>p.locator(q).first()
  const click=async q=>{if(narrow){await first(q).tap();await p.waitForTimeout(120)}else await first(q).click()}
  const press=async k=>p.keyboard.press(k)
  const enter=async q=>{await first(q).focus();await press('Enter')}
  const visible=async q=>first(q).isVisible()
  const check=(k,v)=>{row.checks[k]=!!v}
  const observe=async(k,screenshot=false)=>{
    await p.waitForTimeout(230)
    const result=await p.evaluate(()=>{
      const a=document.activeElement
      const area=q=>{const el=document.querySelector(q);if(!el)return null
        const b=el.getBoundingClientRect()
        return [b.x,b.y,b.width,b.height].map(Math.round)}
      return {
        focus:[a.localName,a.className,a.getAttribute('aria-label')||a.textContent.trim().slice(0,32)].join(' ').trim(),
        title:document.querySelector('h1')?.innerText??null,
        theme:document.documentElement.dataset.theme,
        textScale:document.documentElement.dataset.textScale,
        messageList:area('.message-list'),composer:area('.composer-region'),
        viewOverflow:document.documentElement.scrollWidth>innerWidth+1,
        offscreenFocus:a===document.body||!a.getClientRects().length||a.getBoundingClientRect().top>=innerHeight||a.getBoundingClientRect().bottom<=0,
        activeInHeader:!!a.closest('.conversation-header'),
        activeOnSearchTrigger:!!a.closest('[aria-controls=chat-search-bar]'),
        activeInNavigation:!!a.closest('.settings-navigation,.conversation-list,.channel-row,.list-search,.conversation-sidebar')
      }
    })
    row.observations[k]=result
    if(screenshot)await p.screenshot({path:resolve(output,id+'-'+k+'.png')})
    return result
  }
  const maya='.conversation-row[title="Maya Chen"]',back='.conversation-identity button'
  const previous='.route-toolbar button',start='.conversation-row'
  const open=async()=>{await p.goto(url);await first(start).waitFor()}
  const toList=async()=>{if(narrow&&await visible(back))await click(back)}
  const settings='.rail-bottom button[aria-label="Settings"]'
  const menu='.header-actions .action-menu>button'
  const section=async(name,fn)=>{
    try{await fn()}catch(e){
      report.errors.push([id,name,e.message.replace(/\x1b\[[0-9;]*m/g,'').slice(0,430)])
      await p.screenshot({path:resolve(output,id+'-'+name+'-failure.png')})
    }
  }
  await section('messages',async()=>{
    await open()
    await press('Control+k')
    await first('.list-search input').fill('Maya')
    await enter(maya)
    const home=await observe('private',true)
    check('private-selected',home.title==='Maya Chen')
    if(narrow)check('open-private-focus',home.activeInHeader&&!home.offscreenFocus)
    const draft='Saturday at ten?\n週六十點？'
    await first('textarea').fill(draft)
    await click(menu);await press('End');await press('Escape')
    check('menu-escape',await first(menu).evaluate(n=>document.activeElement===n)&&!await visible('[role=menu]'))
    const last=p.locator('article.message-row').last()
    await last.focus();await press('Shift+F10')
    const actions='[role=dialog][aria-label="Message details"],[role=menu][aria-label="Message actions"]'
    await first(actions).waitFor()
    await observe('message-actions',width===1366||width===390)
    check('message-actions',await first(actions).evaluate(n=>n.contains(document.activeElement)))
    await press('Escape')
    check('message-actions-focus',!await visible(actions)&&await last.evaluate(n=>document.activeElement===n))
    await press('Control+f');await first('#chat-search-input').fill('Saturday')
    await press('Tab')
    await observe('search')
    await press('Escape')
    const after=await observe('search-return',width===390)
    check('search-escape-stays',after.title==='Maya Chen')
    check('search-escape-closes',!await visible('#chat-search-input'))
    check('search-escape-focus',after.activeOnSearchTrigger)
    if(!await visible('textarea'))await enter(maya)
    if(await visible('#chat-search-input'))await click('.chat-search-bar button:last-child')
    check('draft-after-search',await first('textarea').inputValue()===draft)
    await click('.composer [aria-label="Open attachment"]')
    const attachment=await observe('attachment')
    check('attachment-visible',!!attachment.title&&attachment.title!=='Maya Chen')
    check('attachment-focus',!attachment.offscreenFocus)
    await press('Escape')
    const fromFile=await observe('attachment-return')
    check('attachment-escape',fromFile.title==='Maya Chen'&&await visible('textarea'))
    if(await visible(previous))await click(previous)
    if(!await visible('textarea')&&await visible(maya))await enter(maya)
    check('draft-after-file',await first('textarea').inputValue()===draft)
    if(narrow){
      await press('Escape')
      const list=await observe('list')
      check('list-escape-focus',list.activeInNavigation&&!list.offscreenFocus)
    }
  })
  await section('preferences',async()=>{
    await open()
    if(narrow){await click(maya);await first(back).waitFor();await toList();await first(settings).waitFor()}
    await click(settings)
    await enter('.settings-navigation button:has-text("Appearance")')
    const appearance=await observe('appearance',true)
    check('appearance-heading',appearance.title==='Appearance'&&!appearance.offscreenFocus)
    await click('.appearance-choice:has([value="dark"])')
    const dark=await observe('dark',width===1366)
    check('dark-applied',dark.theme==='dark')
    if(narrow){
      await click(previous)
      const nav=await observe('preferences-return')
      check('preferences-return-focus',nav.activeInNavigation&&!nav.offscreenFocus)
    }
    await click('.settings-navigation button:has-text("Accessibility")')
    await first('input[type=range]').press('Home')
    await first('input[type=range]').press('ArrowRight')
    const text=await observe('scale')
    check('scale-independent',text.textScale==='112'&&text.theme==='dark')
    if(narrow)await click(previous)
    await click('.settings-sidebar .list-heading button')
    const returned=await observe('chat-return')
    check('settings-resume',returned.title==='Maya Chen'&&returned.textScale==='112'&&returned.theme==='dark')
    check('settings-resume-focus',returned.activeInHeader&&!returned.offscreenFocus)
  })
  await section('groups',async()=>{
    await open()
    await click('.group-switch[title="Harbor Collective"]')
    await observe('group',width===1366)
    check('group-no-composer',!await visible('textarea'))
    if(narrow)await click('.mobile-channel-back')
    const channel='.channel-row[aria-label^="summer-exhibition"]'
    await enter(channel)
    const context=await observe('channel',true)
    check('channel-selected',context.title==='summer-exhibition')
    if(narrow)check('open-channel-focus',context.activeInHeader&&!context.offscreenFocus)
    if(narrow){await click(menu);await click('[role=menuitem]')}else await click('.members-header-button')
    await first('[role=dialog]').waitFor()
    await press('Escape')
    const closed=await observe('members-return')
    check('members-return',closed.title==='summer-exhibition'&&!await visible('[role=dialog]')&&!closed.offscreenFocus)
    await press('Control+k')
    await observe('group-search')
    check('group-search-focus',await p.evaluate(()=>document.activeElement.matches('input[type=search]')))
  })
  check('horizontal-overflow-absent',Object.values(row.observations).every(v=>!v.viewOverflow))
  await p.close()
  console.log(id,Object.keys(row.checks).filter(k=>!row.checks[k]),report.errors.filter(([i])=>i===id))
  await writeFile(resolve(output,'results.json'),JSON.stringify(report,null,2)+'\n')
}
try{
  for(const [w,h] of [[390,844],[1366,768],[768,1024],[1024,768],[360,740]])await run(w,h)
}finally{await browser.close();http.close()}
if(report.errors.length||report.runs.some(r=>Object.values(r.checks).includes(false)))process.exitCode=1
