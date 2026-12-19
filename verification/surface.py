exec(open('profiles.py').read().split('for fn in [contact')[0])
def view(screen):
 wait(320)
 metrics=t.locator('.folioSheet,.folioColumns,.folioIdentity,.folioHeading,.folioActions,.folioFind,.folioTabs,.folioRelations,.printEditor,dialog[open] article').evaluate_all('els=>els.filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+1).map(e=>[e.className,e.scrollWidth,e.clientWidth])')
 assert not metrics,(screen,metrics)
 assert t.locator('main').inner_text()
def directory():
 start();enter('週末走讀');title()
 for w in [1920,1440,1366,1150,1090,1024,910,820,768,430,390,375,360,320]:
  box(w,800);view(w)
 print('14 Room widths OK')
 box(1440,900)
 t.locator('.folioTabs button').nth(2).focus();t.keyboard.press('Space');check('尚未分享檔案')
 t.locator('.folioTabs button').nth(1).focus();t.keyboard.press('Enter');t.locator('.folioPhoto').first.click();check('返回原訊息')
 t.keyboard.press('Escape');wait(220);assert not t.locator('dialog').count()
 assert t.locator('.folioTabs button').nth(1).get_attribute('aria-pressed')=='true'
 t.locator('.folioPrint button').click();click('聲音');t.keyboard.press('Escape');wait(180);assert txt('自訂封面').count()
 print('Keyboard categories, preview return & unsaved cover cancellation OK')
def people():
 start()
 arts=set()
 for name in ['Maya Chen','Grace Yu','Oliver Su','Nina Huang','Daniel Lee','Noah Park','Iris Chang']:
  btn(name);title();arts.add(t.locator('.folioPrint svg').evaluate('e=>e.innerHTML'));view(name)
  assert not t.locator('.folioPrint button').count()
  btn('返回')
 print('Contact artwork variants',len(arts));assert len(arts)==7
def sparse():
 start();btn('封存的對話');btn('Yuna Wu');title();box(360,740);view('Yuna');visible('MobileNew')
for fn in [directory,people,sparse]:
 box(1440,900);clean();run(fn.__name__,fn)
print('ERRORS',errors,failures)
assert not errors and not failures
