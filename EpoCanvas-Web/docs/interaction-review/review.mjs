// Independent black-box checks against the compiled, isolated EpoCanvas Web UI.
import { chromium } from 'playwright'
import { createServer } from 'node:http'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join, resolve, extname, sep } from 'node:path'
import { once } from 'node:events'

const dist = fileURLToPath(new URL('../../build/web/', import.meta.url))
const out = resolve(process.argv[2] || 'interaction-results')
await mkdir(out, {recursive:true})
const identity = JSON.parse(await readFile(join(dist, 'build-identity.json'), 'utf8'))
if (identity.profile !== 'test-only') throw Error('Use an isolated test-only build.')
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json','.woff2':'font/woff2'}
const http = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname
    const file = resolve(dist, path === '/' ? 'index.html' : '.'+decodeURIComponent(path))
    if(!file.startsWith(dist)) throw Error()
    const content = await readFile(file)
    res.writeHead(200, {'Content-Type':types[extname(file)]||'application/octet-stream'}).end(content)
  } catch { res.writeHead(404).end() }
})
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined})
http.listen(0,'127.0.0.1')
await once(http,'listening')
const url = 'http://127.0.0.1:'+http.address().port+'/'
const report = {identity,chromium:browser.version(),runs:[],errors:[]}
async function run([width,height,scale,locale]) {
  const touch = width<=768
  const id = [width,height,scale,locale].join('-')
  const page = await browser.newPage({viewport:{width,height},locale,isMobile:touch,hasTouch:touch})
  const checks = {}, layout = {}
  report.runs.push({id,checks,layout})
  page.on('pageerror',e=>report.errors.push([id,e.message]))
  page.on('requestfailed',r=>report.errors.push([id,new URL(r.url()).pathname]))
  page.on('response',r=>{if(r.status()>=400)report.errors.push([id,r.status(),new URL(r.url()).pathname])})
  const el = s=>page.locator(s).first()
  const click = s=>touch?el(s).tap():el(s).click()
  const check = (key,result)=>{
    checks[key]=!!result
    if (!result) report.errors.push([id,key])
  }
  const snap = async key=>{
    await page.waitForTimeout(190)
    await page.screenshot({path:join(out,id+'-'+key+'.png')})
    check(key+'-width',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  }
  const timeline = async key=>{
    await el('.message-list').scrollIntoViewIfNeeded()
    await snap(key)
    const m = await page.evaluate(()=>{
      const box = s=>document.querySelector(s).getBoundingClientRect()
      const log=box('.message-list'), composer=box('.composer-region'), view=box('.chat-view')
      return {height:Math.round(log.height),visible:Math.round(Math.min(log.bottom,view.bottom,innerHeight)-Math.max(log.top,view.top,0)),overlap:Math.max(0,Math.round(log.bottom-composer.top))}
    })
    layout[key]=m
    check(key+'-readable',m.visible>=120&&m.overlap<=1)
  }
  page.setDefaultTimeout(16000)
  try {
    await page.goto(url)
    await el('.conversation-row').waitFor()
    if(scale===200){
      await click('.rail-bottom .rail-destination:nth-child(2)')
      await click('.settings-nav-group:first-child button:nth-of-type(3)')
      await el('input[type=range]').press('End')
      if(touch)await click('.route-toolbar button')
      await click('.organization-rail>.rail-destination')
    }
    check('scale',await page.evaluate(()=>Number(document.documentElement.dataset.textScale))===scale)
    const maya = '.conversation-row[title="Maya Chen"]'
    const back = '.conversation-identity button'
    const menu = '.header-actions .action-menu>button'
    const fit=await page.locator('.list-filters').first().evaluate(el=>{
      const tabs=Array.from(el.querySelectorAll('button'));
      const boxes=tabs.map(n=>n.getBoundingClientRect());
      return tabs.length>0&&tabs.every((n,i)=>n.scrollWidth<=n.clientWidth+1&&n.scrollHeight<=n.clientHeight+1&&
        boxes.every((r,j)=>j===i||r.left>=boxes[i].right||r.right<=boxes[i].left||r.top>=boxes[i].bottom||r.bottom<=boxes[i].top))
    })
    check('filter-labels-fit',fit)
    if(touch)await click(maya)
    await timeline('private')
    await click(menu)
    await snap('menu')
    const box=await el('[role=menu]').boundingBox()
    layout.menu={top:Math.round(box.y),bottom:Math.round(box.y+box.height)}
    check('menu-bounds',box.y>=0&&box.y+box.height<=height+1)
    await page.keyboard.press('End')
    check('menu-end',await el('[role=menu]').evaluate(n=>{
      const last=n.lastElementChild, b=last.getBoundingClientRect()
      return document.activeElement===last&&b.bottom<=innerHeight+1&&b.top>=0
    }))
    await page.keyboard.press('Escape')
    check('escape-restores-focus',await el(menu).evaluate(n=>document.activeElement===n)&&!await el('[role=menu]').count())
    const text='新消息 字體 New message\n第二行'
    await el('textarea').fill(text)
    if(touch)await click(back)
    await click('.group-switcher .group-switch')
    await snap('group')
    check('no-group-composer',!await el('textarea').count())
    if(touch)await click('.mobile-channel-back')
    const projects='.space-section:nth-of-type(2) button[aria-expanded]'
    await click(projects)
    check('collapse-space',await el(projects).getAttribute('aria-expanded')==='false')
    await click(projects)
    check('expand-space',await el(projects).getAttribute('aria-expanded')==='true')
    await click('.channel-row[aria-label^="summer-exhibition"]')
    await timeline('channel')
    if(!touch)check('one-channel-selected',await page.locator('.channel-row.selected').count()===1)
    if(touch){await click(menu);await click('[role=menuitem]')}
    else await click('.members-header-button')
    await snap('members')
    check('members-open',await el('[role=dialog],dialog[open]').isVisible())
    await page.keyboard.press('Escape')
    check('close-members',await el('.conversation-header h1').innerText()==='summer-exhibition'&&!await el('[role=dialog],dialog[open]').count())
    if(touch)await click(back)
    await click('.rail-bottom button:nth-child(2)')
    await click('.settings-nav-group:first-child button:nth-of-type(2)')
    for(const [n,mode] of [[2,'dark'],[4,'contrast'],[3,'system'],[1,'light'],[2,'dark']]){
      await click('.appearance-choice:nth-of-type('+n+')')
      if(mode==='system')await page.emulateMedia({colorScheme:'dark'})
      await snap('appearance-'+mode)
      check('theme-'+mode,await page.evaluate(()=>document.documentElement.dataset.theme)===(mode==='system'?'dark':mode))
    }
    if(touch)await click('.route-toolbar button')
    await click('.settings-sidebar .list-heading button')
    check('settings-return',await el('.conversation-header h1').innerText()==='summer-exhibition')
    if(touch)await click(back)
    await click('.organization-rail>.rail-destination')
    if(touch)await click(maya)
    check('draft-restored',await el('textarea').inputValue()===text)
    await snap('restored')
    if(touch)await click(back)
    await click('.group-switcher .group-switch')
    if(touch&&await el('.mobile-channel-back').isVisible())await click('.mobile-channel-back')
    if(touch&&await el(back).isVisible())await click(back)
    await click('.channel-row[aria-label^="introductions"]')
    await el('[role=dialog] input[type=checkbox]').waitFor()
    check('gated',!await el('textarea').count())
    await snap('disclosure')
    const accept=el('[role=dialog] .button.primary,[role=dialog] .button-primary,[role=dialog] .primary')
    check('blocked-before-check',await accept.isDisabled())
    await el('[role=dialog] input[type=checkbox]').check()
    await accept.click()
    await el('textarea').waitFor()
    await timeline('ack')
    await el('textarea').fill('Disclosure review')
    await snap('draft')
    await click('.scope-strip button')
    await el('[role=dialog],dialog[open]').waitFor()
    await page.keyboard.press('Escape')
    check('ack-retained',await el('textarea').isEnabled()&&await el('textarea').inputValue()==='Disclosure review')
  } catch(e) {
    report.errors.push([id,e.message.replace(/\x1b\[[0-9;]*m/g,'').slice(0,480)])
    await page.screenshot({path:join(out,id+'-failure.png')})
  } finally {
    await page.close()
    console.log(id,report.errors.filter(([i])=>i===id))
  }
}
try {
  for(const set of [[360,740,200,'en-US'],[390,844,100,'en-US'],[768,1024,100,'zh-TW'],[1024,768,200,'en-US'],[1440,900,100,'en-US'],[360,640,100,'en-US']])await run(set)
} finally {
  await browser.close()
  http.close()
  await writeFile(join(out,'results.json'),JSON.stringify(report,null,2)+'\n')
}
if(report.errors.length) process.exitCode=1
