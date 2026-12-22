import sys
sys.argv.append('Account')
exec(open('branches.py').read().split('errors=[]')[0])
import json
enterScope('Account')
click('聊天與輸入');editing();d=main('.tagEditor').first
for w,h in [(1440,900),(1024,768),(768,900),(390,844),(360,750),(1920,1080)]:
 t.set_viewport_size({'width':w,'height':h})
 for sel in [True,False]:
  d.locator('summary').click();wait(180)
  data=t.evaluate("""()=>[...document.querySelectorAll('.page .toggle')].filter(b=>b.checkVisibility()).map(b=>[b.getAttribute('aria-label'),b.getBoundingClientRect().right])""")
  print(w,sel,data)
  assert len(data)==(3 if sel else 2) and max(x[1] for x in data)-min(x[1] for x in data)<1
  if sel:shot('Align'+str(w))
click('取消');click('音訊與視訊');editing();shot('Devices');click('預覽攝影機')
t.wait_for_function('()=>document.querySelector(".deviceFeed video")?.videoWidth>0');shot('DeviceOn')
click('取消');main('.deviceFeed').wait_for(state='detached');assert not main('.deviceFeed').count()
enterScope('Room')
for p in ['成員','角色','共享內容','權限與例外','退出']:
 t.locator('aside.settings').get_by_text(p,exact=True).click()
 if p=='權限與例外':
  editing();main('.accessCategory > button').first.click()
 for w in [1440,390,360]:
  t.set_viewport_size({'width':w,'height':844});wait(100);shot(p+str(w))
  assert main('.scroll').first.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
 t.set_viewport_size({'width':1440,'height':900})
b.close()
