exec(open('cover.py').read().split('for fn in [categories')[0])
def mark(selector):
 b=t.locator(selector).first
 assert b.evaluate("""el=>{let css=getComputedStyle(el.querySelector('.selectionStripe'));return css.clipPath==='none' && parseFloat(css.top)===0 && Math.abs(parseFloat(css.height)-el.clientHeight)<1}"""),selector
def anchor():
 start();mark('.normal .thread.selected');btn('週末走讀');wait(260)
 assert not t.locator('.flow .mine em,.account em').count() and t.locator('.flow .sender em').count()
 m=t.locator('.msg.mine');m.first.hover();shot('X-Quick')
 m.first.locator('.quick button').last.click();t.locator('.popup').wait_for();t.keyboard.press('Escape')
 go();mark('.rail .thread.selected');mark('.channel.selected');shot('X-Channel')
 start()
 for m in [t.locator('.bubble').first,t.locator('.msg:not(.mine) .bubble').last,t.locator('.bubble').last]:
  m.scroll_into_view_if_needed();wait(200);b=m.bounding_box()
  for l in (6,b['width']-6):
   x,y=round(b['x']+l),round(b['y']+b['height']/2)
   t.mouse.click(x,y,button='right');wait(280)
   r=t.locator('.popup').bounding_box()
   assert r
   d=max(r['x']-x,x-r['x']-r['width'],r['y']-y,y-r['y']-r['height'],0)
   print('pointer',x,y,'menu',r,'gap',d)
   assert d<=5
   if m is not None and x>1050:shot('X-Menu')
   t.keyboard.press('Escape');wait(135)
 t.locator('.msg').last.focus();t.keyboard.press('Shift+F10');wait(250)
 assert t.locator('.popup [role=menuitem]:focus').count()
 t.keyboard.press('Escape')
def motion():
 start();t.locator('.bubble').last.click(button='right');t.mouse.move(0,0);wait(240)
 glyphs=t.locator('.reactions .glyph')
 assert glyphs.count()==5
 if not Path('shots/X-Menu.png').exists():shot('X-Menu')
 a=glyphs.evaluate_all("gs=>gs.map(g=>getComputedStyle(g.querySelector('svg [class]')).transform)")
 shot('X-Frame');wait(170)
 c=glyphs.evaluate_all("gs=>gs.map(g=>getComputedStyle(g.querySelector('svg [class]')).transform)")
 assert a!=c
 assert glyphs.evaluate_all("gs=>gs.every(g=>g.getAnimations({subtree:true}).length>=2)")
 t.locator('.reactions button').last.click();wait(320);t.mouse.move(0,0);shot('X-Palette')
 count=0
 for cat in t.locator('.emTabs button').all():
  cat.click();t.mouse.move(0,0);wait(220)
  a=t.locator('.emGrid .glyph');count+=a.count()
  assert a.evaluate_all("gs=>gs.every(g=>g.dataset.motion && getComputedStyle(g).getPropertyValue('--action'))")
  assert a.first.evaluate("g=>g.getAnimations().length>0")
  assert not a.last.evaluate("g=>g.getBoundingClientRect().top>innerHeight && g.getAnimations().length>0")
 print('autonomous recipes',count)
 assert count==1870
 t.emulate_media(reduced_motion='reduce');wait(180);assert not t.locator('.palette .glyph').evaluate_all("gs=>gs.some(g=>g.getAnimations({subtree:true}).length)")
 t.emulate_media(reduced_motion='no-preference');t.keyboard.press('Escape')
 send('😂');assert t.locator('.soloEmoji .glyph svg .tears').count()
def sharing():
 start();obs=t.context.new_page();obs.set_default_timeout(9000)
 obs.goto(os.environ['EPO_TEST_URL']);obs.select_option('[name=actor]','maya');obs.get_by_text('進入工作區',exact=True).click();obs.get_by_title('Alex Lin',exact=True).click()
 dot=obs.locator('main header .avatar em');dot.wait_for();settings();click('隱私與例外');click('編輯');scope=t.locator('.audience').first
 scope.locator('select').first.select_option('nobody');t.locator('.sheetBar .primary').click();dot.wait_for(state='detached');shot('X-Privacy')
 leave();assert not t.locator('main header .avatar em').count()
 settings();click('隱私與例外');click('編輯');scope.locator('summary').click();scope.locator('details select').first.select_option('yes');t.locator('.sheetBar .primary').click();dot.wait_for()
 leave();t.locator('main header .avatar em').wait_for()
 obs.get_by_title('個人設定',exact=True).click();obs.get_by_text('隱私與例外',exact=True).first.click();obs.locator('.sheetBar .action').click();obs.locator('.audience select').first.select_option('nobody');obs.locator('.sheetBar .primary').click()
 t.locator('main header .avatar em').wait_for(state='detached');obs.close()
def governance():
 start();settings();click('外觀');click('編輯');t.locator('.themes button').nth(1).click();t.locator('.sheetBar .primary').click();wait(450);leave();go();btn('更多');click('設定');click('權限與例外')
 shot('X-Summary');click('編輯');full();shot('X-Rights');search=t.locator('[placeholder=尋找權限]');search.fill('不存在');check('找不到相符的權限')
 search.fill('管理此處角色');t.locator('.page section [role=switch]').first.click();shot('X-Risk')
 t.locator('.sheetBar .primary').click();t.locator('.inlineForm').wait_for();check('變更可能限制');shot('X-Warning');click('取消')
 box(390,844);wait(310)
 if t.locator('.preferences').is_visible():
  assert t.locator('.page').evaluate('e=>e.scrollWidth<=e.clientWidth+1');shot('X-Narrow')
for fn in [anchor,motion,sharing,governance]:
 box(1440,900);clean();run(fn.__name__,fn)
print('ERRORS',errors,failures)
assert not errors and not failures
