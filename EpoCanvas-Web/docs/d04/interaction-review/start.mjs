// Fresh entry and touch do not reuse a keyboard-active context.
import {chromium} from '@playwright/test'
import {spawn} from 'node:child_process'
import {resolve} from 'node:path'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {once} from 'node:events'
const cwd=resolve(process.argv[2]),out=resolve(process.argv[3])
const identity=JSON.parse(await readFile(resolve(cwd,'build/web/build-identity.json'),'utf8'))
if(identity.profile!=='test-only')throw Error('Isolated Web build required')
await mkdir(out,{recursive:true})
const report={identity,entries:[]},port=process.env.REVIEW_PORT||'47802'
const server=spawn(process.execPath,['scripts/start-web.mjs'],{cwd,env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
let browser
try{
  await once(server.stdout,'data')
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
  report.browser=browser.version()
  for(const [width,height] of [[1366,768],[390,844]]){
    const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:width===390,hasTouch:width===390,locale:'en-US',timezoneId:'Asia/Taipei',colorScheme:'light'})
    await p.goto('http://127.0.0.1:'+port+'/web/')
    await p.locator('.conversation-row').first().waitFor()
    if(width===390)await p.locator('.conversation-row[title="Maya Chen"]').tap()
    await p.locator('.conversation-title-button').first().waitFor()
    await p.evaluate(()=>document.fonts.ready)
    await p.waitForTimeout(300)
    const state=await p.evaluate(()=>({
      focus:document.activeElement.localName,
      ring:document.querySelector('.conversation-title-button').matches(':focus-visible'),
      font:getComputedStyle(document.querySelector('.message-bubble p')).fontFamily
    }))
    report.entries.push({width,height,...state})
    await p.screenshot({path:resolve(out,'fresh-'+width+'.png')})
    await p.close()
  }
}finally{
  if(browser)await browser.close()
  server.kill()
  await writeFile(resolve(out,'fresh.json'),JSON.stringify(report,null,2)+'\n')
  console.log(report.entries)
}
