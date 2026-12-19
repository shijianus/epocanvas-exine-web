exec(open('deep.py').read().split('for fn in [security')[0])
t.set_default_timeout(20000)
def scope(label):
 t.locator('.scope').click();t.locator('[role=menuitem]').filter(has_text=label).first.click();wait(210)
def scopes():
 start();typebox('保留這段草稿')
 for kind in ['私聊','Room','Group','Space','Channel','全部']:
  scope(kind);assert t.locator('.normal .thread').count()>0 and not t.locator('.results').count()
  assert t.input_value('textarea')=='保留這段草稿' and 'Maya Chen' in t.locator('main header').inner_text()
  if kind=='Room':shot('R-ListRoom')
 scope('私聊');t.locator('.find input').click();wait(260)
 assert not t.locator('.find [title=返回],.calendars,.results [type=date]').count()
 assert 0<t.locator('.results .row').count()<=5
 shot('R-Recent')
 scope('全部');find('河濱');assert t.locator('.results mark').count()
 shot('R-Results')
 find('我');rail=t.locator('.dayRail button').last;before=t.locator('.results').evaluate('e=>e.scrollTop');rail.hover();wait(270)
 assert rail.locator('span').evaluate('e=>getComputedStyle(e).opacity')=='1'
 assert before==t.locator('.results').evaluate('e=>e.scrollTop')
 shot('R-DateHover');rail.click();wait(200);assert t.locator('.results').evaluate('e=>e.scrollTop')>before
 btn('結束搜尋');assert t.locator('.scope').inner_text()=='私聊';assert t.input_value('textarea')=='保留這段草稿'
def images():
 start();btn('週末走讀')
 file=t.locator('.composer input[type=file]')
 count=t.locator('.flow .bubble').count()
 file.set_input_files('shots/01-Chat.png');wait(800)
 assert t.locator('.fileTray img').count()==1 and t.locator('.flow .bubble').count()==count
 t.locator('.fileTray button.line').first.click();dialog().locator('img').wait_for(state='visible');dialog().locator('img').evaluate('e=>e.decode()');assert dialog().locator('img').evaluate('e=>e.complete && e.naturalWidth===1440');btn('關閉')
 typebox('先確認');t.keyboard.press('Enter');wait(460);assert t.locator('.fileTray').count() and t.locator('.flow .bubble').count()==count
 t.locator('textarea').evaluate("""el=>{let d=new DataTransfer;d.items.add(new File(['image'],'clipboard.png',{type:'image/png'}));el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))}""")
 wait(240);assert t.locator('.fileTray button.line').count()==2;btn('移除');wait(180);assert t.locator('.fileTray button.line').count()==1;btn('移除');t.locator('.fileTray').wait_for(state='detached');assert not t.locator('.fileTray').count()
 file.set_input_files('shots/01-Chat.png');wait(370)
 btn('Maya Chen');wait(180);assert not t.locator('.fileTray').count()
 btn('週末走讀');wait(220);assert t.locator('.fileTray').count()==1
 shot('R-Confirm');btn('傳送');wait(900);assert not t.locator('.fileTray').count()
 assert t.locator('.flow .bubble').count()==count+1
def anchor():
 for w,h in [(1440,900),(1024,768),(390,780),(320,568)]:
  t.set_viewport_size(dict(width=w,height=h));start()
  if not t.locator('.flow').is_visible():btn('Maya Chen')
  wait(225); assert t.locator(".compose textarea").evaluate("e=>e.clientHeight>=40 && e.scrollHeight<=e.clientHeight+1")
  for idx in [-1,0]:
   m=t.locator('.msg .bubble').nth(idx);m.click(button='right');wait(260)
   pos=t.locator('.popup').bounding_box()
   if w==1440 and idx==-1:shot('R-Anchor')
   t.locator('.reactions button').last.click();wait(245)
   rect=t.locator('.palettePanel').bounding_box()
   print(w,pos,rect,flush=True)
   assert max(abs(pos[k]-rect[k]) for k in ('x','y'))<1
   assert rect['x']>=0 and rect['x']+rect['width']<=w and rect['y']+rect['height']<=h
   if idx==-1:shot('R-Expanded'+str(w))
   icon=t.locator('.emGrid button').first
   icon.hover();assert icon.locator('span').evaluate('e=>getComputedStyle(e).animationName')!='none'
   t.keyboard.press('Escape');wait(220)
 t.set_viewport_size(dict(width=1440,height=900))
def prefs2():
 start();settings();click('通知');click('選擇對話');dialog().get_by_text('週末走讀',exact=True).click();wait(240)
 t.locator('.page select').select_option('none');wait(160);assert t.locator('.page select').input_value()=='none'
 t.locator('.toggle').click();wait(200);shot('R-Notifications');leave();check('已隱藏預覽')
 settings();click('外觀');t.locator('.themes button').nth(1).click();wait(210);leave()
 t.locator('.bubble').last.click(button='right');shot('R-DuskMenu');t.keyboard.press('Escape');find('我');shot('R-DuskSearch')
 t.emulate_media(reduced_motion='reduce');btn('結束搜尋');btn('表情');e=t.locator('.emGrid button').first;e.hover();assert e.locator('span').evaluate('e=>getComputedStyle(e).animationName')=='none'
for f in [scopes,images,anchor,prefs2]:
 t.set_viewport_size(dict(width=1440,height=900));clean();run(f.__name__,f)
print('ERRORS',errors,failures)
assert not failures and not errors
