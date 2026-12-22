import sys,json,pathlib
exec(open('evidence.py').read().rsplit('\nexecute()',1)[0])
controls=t.locator('main.preferences > section :is(button,select,input,textarea,summary,a[href]):visible')
def upList():
 return main('.page .row:has(button[title="上移"]),.preferences .page .row:has(button[title="移動至其他空間"]),.preferences .page .row:has(button[title="更多"])').evaluate_all("es=>es.map(e=>e.innerText.split('\\n')[0])")
def read(c):
 return c.evaluate("""e=>e.matches('select,input,textarea')?e.value:e.getAttribute('aria-checked')??e.getAttribute('aria-pressed')??e.classList.contains('selected')""")
for i,x in enumerate(x for x in json.load(open('writes.json')) if x['scope']==kind):
 if kind=='Account' and i%4!=int(sys.argv[2]):continue
 j=x['index'];p=x['page'];a=x['control']
 key=(p,j)

 print('RUN',p,j,a[:6])
 openScope(p,True,True)
 c=controls.nth(j)
 if a=='上移':
  before=upList();names=before[:];idx=1 if p=='角色' else (j-5)//3+1
  names[idx],names[idx-1]=names[idx-1],names[idx]
  c.click();saved();openScope(p,True)
  assert names==upList(),(names,upList())
  value=names
 else:
  v=x['after']
  if p=='音訊與視訊':
   c.locator('option').nth(1).wait_for(state='attached');v=c.locator('option').nth(1).get_attribute('value');assert v
  if x['op']=='select':c.select_option(v)
  elif x['op']=='fill':c.fill(v)
  elif x['op']=='range':c.click();c.press('ArrowLeft')
  else:c.click()
  value=read(c)
  if x['op']=='click' and p=='外觀':assert value in (True,'true')
  if a=='Level':storedReview()
  else:saved()
  if v=='en':
   start();btn('Personal settings');click('Language & access');editing()
  elif a=='name' and kind!='Account':
   start()
   if kind=='Group':btn(value);btn('組織選單');t.get_by_role('menuitem',name='組織設定').click()
   else:
    if kind=='Room':btn(value)
    if kind=='Channel':btn('Harbor Collective');click(value)
    btn('更多');click('設定')
   nav(p);editing()
  else:openScope(p,True)
  if p=="音訊與視訊":c.locator("option").nth(1).wait_for(state="attached")
  assert read(c)==value,(read(c),value)
  if p=='音訊與視訊' and j==3:
   wait(300)
   assert value==state('p.videoinput')
   if c.locator('option:checked').is_disabled():
    assert '原裝置無法使用' in c.locator('option:checked').inner_text()
    assert row('預覽攝影機').is_disabled()
    shot('Unavailable')
    c.select_option('');saved();openScope(p,True)
    assert read(c)=='' and not state('p.videoinput')
    print('PASS unavailable retained, reset saved and reopened')
   click('預覽攝影機')
   t.wait_for_function("()=>document.querySelector('.deviceFeed video')?.videoWidth>0")
   click('停止預覽')
 print('PASS',json.dumps([kind,p,j,value],ensure_ascii=False))
assert not errors
if kind=='Account' and sys.argv[2]=='0':tag()
b.close()
