exec(open('check.py').read().split('for fn in [search')[0])
import json
t.set_default_timeout(7000)
start()
def badge(name):
 return t.locator('.thread[title="'+name+'"] strong').all_inner_texts()
assert badge('Harbor Collective')==['3']
assert badge('週末走讀')==['2']
btn('週末走讀');wait(620);assert not badge('週末走讀')
shot('ReadRoom')
btn('Harbor Collective');wait();assert badge('Harbor Collective')==['3']
click('design');wait(650);assert badge('Harbor Collective')==['2']
click('一般討論');wait(650);assert not badge('Harbor Collective')
print('PASS room, directory and channels')
start();assert not badge('Harbor Collective') and not badge('週末走讀')
btn('Grace Yu');wait(700);assert not badge('Grace Yu')
assert t.locator('.msg').count()>=10
shot('Grace')
find('暗房');wait(620);t.locator('.results [data-date]').first.wait_for();t.locator('.results button').filter(has_text='暗房').first.click();wait()
shot('Found');assert t.locator('.flow .msg').filter(has_text='我六點到暗房。').first.evaluate('n=>n.getBoundingClientRect().bottom>0 && n.getBoundingClientRect().top<innerHeight')
print('PASS persistence, dates and located sample')
start('history')
find('河岸');wait(800)
if t.locator('button.moreDays').count():t.locator('button.moreDays').click()
wait()
for _ in range(6):
 if not txt('更多結果').count():break
 click('更多結果');wait(650)
rail=t.locator('.dayRail button')
print('date count',rail.count());assert rail.count()>=2
rail.last.click();shot('DateJump')
start();settings();click('隱私與例外')
def measure(s):
 wait(300)
 out=t.evaluate("""()=>{let q=s=>document.querySelector(s), rect=e=>[Math.round(e.getBoundingClientRect().left),Math.round(e.getBoundingClientRect().right)], a=q('.sheetHeading'), b=q('.page .sheetFields'), c=q('.preferences>section'),rows=Array.from(document.querySelectorAll('.audience > .row select')),css=getComputedStyle(document.body);return {width:innerWidth,heading:rect(a),body:rect(b),overflow:c.scrollWidth-c.clientWidth,controls:[...new Set(rows.map(el=>rect(el).toString()))],elements:[...document.querySelectorAll('.page button,.page select,.page input')].filter(el=>el.checkVisibility()&&el.offsetWidth&&el.getBoundingClientRect().right>innerWidth+1).length,colors:['paper','ink','sub','sel','accent','sidebar','inverse','field','in','out'].map(k=>css.getPropertyValue('--'+k))}}""")
 print(s,out);shot('Layout'+str(out['width'])+s.replace(' ','-'))
 assert out['overflow']<=1 and out['heading']==out['body'] and out['elements']==0 and len(out['controls'])<=1
def view(w,h):
 t.set_viewport_size({'width':w,'height':h})
for w,h in [(1920,1080),(1440,900),(1366,768),(1024,768),(768,970),(430,900),(390,844),(360,780)]:
 view(w,h);measure('privacy')
 if w in [360,1920]:shot('Privacy'+str(w))
view(1440,900);click('編輯')
sw=t.get_by_role('switch',name='分享已讀狀態')
sw.click();click('通知');click('隱私與例外')
assert sw.get_attribute('aria-checked')=='false'
click('繼續編輯');assert sw.get_attribute('aria-checked')=='true';click('捨棄草稿')
assert sw.get_attribute('aria-checked')=='false'
print('PASS draft isolation and discard')
click('通知');click('編輯')
ctl=t.locator('.noticeEntry').first.locator('select')
ctl.nth(0).select_option('mentions');ctl.nth(1).select_option('hide');shot('Overrides')
t.locator('.sheetBar .primary').click();wait()
click('連線');click('通知');assert ctl.first.input_value()=='mentions' and ctl.last.input_value()=='hide'
print('PASS inline notification overrides')
click('外觀');click('編輯')
for theme in [1,2,0]:
 t.locator('.themes button').nth(theme).click();measure('theme '+str(theme))
slider=t.get_by_label('文字大小',exact=True)
slider.press('End');wait(400);view(390,844);shot('ZoomMobile');measure('large')
view(1366,768);shot('ZoomDesktop');measure('large')
b.close()
