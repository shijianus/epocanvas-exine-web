from playwright.sync_api import sync_playwright
import os,sys,json,time
from pathlib import Path
pw=sync_playwright().start()
live='online' in sys.argv
args={'proxy':{'server':os.environ['HTTPS_PROXY']}} if live else {}
b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--disable-gpu','--no-sandbox',*([] if live else ['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])],**args)
ctx=b.new_context(viewport={'width':1366,'height':768},record_video_dir='videos',record_video_size={'width':1366,'height':768})
t=ctx.new_page();t.set_default_timeout(25000)
errors=[];t.on('pageerror',lambda e:errors.append(str(e)))
base='https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/' if live else os.environ['EPO_TEST_URL']
t.goto(base,timeout=45000)
t.get_by_text('進入工作區',exact=True).first.click()
t.get_by_title('個人設定').first.click()
def watch():t.evaluate("""()=>{
window.audit={frames:0,scrolled:0,focused:0,problems:[],sections:{}}
let last=0
function sample(){
const page=document.querySelector('.preferences .page')
if(page){
 const h=page.querySelector('.sheetHeading'), root=page.parentElement
 let a=document.activeElement
 const bounds=x=>x.getBoundingClientRect()
 const id=page.dataset.section
 audit.sections[id]=(audit.sections[id]||0)+1
 audit.frames++
 if(root.scrollTop!==last)audit.scrolled++
 last=root.scrollTop
 if(root.scrollWidth>root.clientWidth+1 && audit.problems.length<20)audit.problems.push([id,'overflow',root.scrollWidth-root.clientWidth])
 if(page.contains(a)&&!h.contains(a)&&a.matches('select,input,button,summary')&&a.matches(':focus-visible')&&a.checkVisibility()){
   audit.focused++
   if(bounds(a).bottom<bounds(h).bottom-1 && audit.problems.length<20)audit.problems.push([id,'focus',a.outerHTML.slice(0,58)])
 }
}
requestAnimationFrame(sample)
}sample()
}""")
watch();prior=[]
def wait(ms=480):t.wait_for_timeout(ms)
def hit(a):
 l=t.get_by_text(a,exact=True).first if isinstance(a,str) else a
 l.hover();wait(115);l.click();wait()
def mark(a):
 print(a,t.locator('.sheetHeading').inner_text().replace('\n','/'),t.locator('.preferences>section').evaluate('e=>e.scrollTop'))
 t.screenshot(path='shots/flow'+a+'.png')
def edit():hit(t.locator('.sheetBar .action'))
def save():hit(t.locator('.sheetBar .primary'));t.locator('.sheetBar[data-edit=false]').wait_for()
wait()
hit('隱私與例外');edit()
d=t.locator('.audience').first
r=d.locator('.row select').first
x=r.bounding_box()['x']
hit(d.locator('summary'));q=d.locator('details select').first
q.select_option('no');wait();mark('Open')
assert abs(x-q.bounding_box()['x'])<1
for i in range(9):t.keyboard.press('Tab');wait(110)
for y in [148,175,165,148,192,-206,-216,-236,-246]:
 t.mouse.move(845,525);t.mouse.wheel(0,y);wait(155)
mark('Scroll');hit(d.locator('summary'));save()
hit('聊天與輸入');edit();f=t.locator('.tagEditor').first
hit(f.locator('summary'));hit(f.locator('input[type=checkbox]').first);mark('Tags');hit(f.locator('summary'))
hit(t.get_by_role('switch',name='Enter 換行'));mark('Shortcuts')
hit('通知');hit('聊天與輸入');hit('繼續編輯');hit('捨棄草稿')
hit('外觀');edit();hit(t.locator('.themes button').nth(1));mark('Dark')
hit(t.locator('.themes button').nth(2));mark('Contrast');hit('捨棄草稿')
if not live:
 hit('音訊與視訊');edit()
 cam=t.locator('.page select').nth(1)
 cam.select_option(index=1);wait(300);save()
 prior.append(t.evaluate('audit'));t.reload();hit('進入工作區');hit(t.get_by_title('個人設定').first);watch();hit('音訊與視訊');edit()
 if cam.locator('option:checked').is_disabled():
  assert '原裝置無法使用' in cam.locator('option:checked').inner_text()
  mark('Unavailable')
 cam.select_option('');wait();hit('預覽攝影機')
 t.wait_for_function("()=>document.querySelector('.deviceFeed video')?.videoWidth>0")
 mark('Preview');hit('停止預覽');save()
hit('安全與裝置');hit(t.locator('.trustDetail button').nth(1));mark('Safety')
hit(t.get_by_title('關閉設定').first);hit(t.get_by_title('週末走讀').first);hit(t.get_by_title('更多',exact=True).first);hit('設定')
hit('權限與例外');edit();hit(t.locator('.accessCategory > button').first);hit('全部禁止')
assert not t.locator('.accessList [aria-checked=true]').count()
hit('全部允許');assert not t.locator('.accessList [aria-checked=false]').count()
mark('Batch');hit(t.locator('footer.save button').first);hit('成員')
q=t.locator('.settingsFilter input');q.fill('MaYa');wait()
assert t.locator('.page>button.row').count()==1
mark('Filter');q.fill('');wait()
assert t.locator('.page>button.row').count()==7
hit(t.locator('.page>button.row').nth(1))
hit(t.locator('.inlineForm button.row').filter(has_text='權限與例外'))
mark('Subject')
assert t.locator('.subject select').input_value()=='maya'
report=t.evaluate('audit')
for old in prior:
 for k in ['frames','scrolled','focused']:report[k]+=old[k]
 report['problems']+=old['problems']
 for k,v in old['sections'].items():report['sections'][k]=report['sections'].get(k,0)+v
print(report);assert not errors,errors
video=t.video;ctx.close();video.save_as('online.webm' if live else 'tour.webm');b.close()
assert not report['problems'],report['problems'][:2]
