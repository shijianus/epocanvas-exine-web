import sys
sys.argv.append('all')
exec(open('branches.py').read().split('errors=[]')[0])
import json
for scope in ['Account','Group','Room','Channel','Chat']:
 t.set_viewport_size({'width':1440,'height':900})
 enterScope(scope)
 nav=t.locator('aside.settings button.row')
 for i in range(nav.count()):
  nav.nth(i).click();wait(85)
  k=main('.page').first.get_attribute('data-section')
  if main('.sheetBar .action').count():editing()
  if k=='privacy':main('.audience summary').first.click()
  if k=='roles':click('新增角色')
  if k=='rights':main('.accessCategory > button').first.click()
  if k=='chat':main('.tagEditor summary').first.click()
  if k=='security':main('.trustDetail button').first.click()
  for w,h in [(1440,900),(1024,768),(768,970),(360,780),(1440,900)]:
   t.set_viewport_size({'width':w,'height':h});wait(70)
   r=t.evaluate("""()=>{let p=document.querySelector('main.preferences>.scroll'),g=p.querySelector('.page'),a=g.getBoundingClientRect(),h=g.querySelector('.sheetHeading').getBoundingClientRect()
   return [p.scrollWidth-p.clientWidth,Math.round(a.height),Math.round(h.width), Array.from(g.querySelectorAll('button,select,input,summary,textarea,.row')).filter(e=>e.checkVisibility()&&e.offsetWidth>0 && (e.getBoundingClientRect().right>innerWidth+1 || e.getBoundingClientRect().left<a.left-1)).map(e=>[e.className,e.tagName,e.innerText.slice(0,8)])]}""")
   if r[0]>1 or r[3]:shot('Overflow'+scope+k+str(w))
   print(json.dumps([scope,k,w,*r],ensure_ascii=False))
b.close()
