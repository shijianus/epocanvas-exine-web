exec(open('deep.py').read().split('for fn in [security')[0])
t.set_default_timeout(20000)
def cycle():
 start();settings()
 panel=t.locator('main.preferences')
 for k in ['隱私與例外','聊天與輸入','訊息操作與記錄','通知','外觀','語言與無障礙','儲存與下載']:
  click(k);wait(200); total=0
  for box in panel.locator('select').all():
   old=box.input_value()
   for v in box.locator('option').evaluate_all('xs=>xs.map(v=>v.value)'):
    box.select_option(value=v);wait(105);assert box.input_value()==v;total+=1
   box.select_option(value=old);wait(110)
  for toggle in panel.locator('[role=switch]').all():
   before=toggle.get_attribute('aria-checked');toggle.click();wait(150);assert toggle.get_attribute('aria-checked')!=before;toggle.click();wait(130);assert toggle.get_attribute('aria-checked')==before;total+=2
  if k=='隱私與例外':
   for edit in panel.locator('.audience button').all():
    edit.click();dialog().locator('select').first.select_option('no');click('儲存');wait(180);edit.click();assert dialog().locator('select').first.input_value()=='no';btn('關閉');total+=2
  print(k,total,flush=True)
def perm():
 for kind in ['週末走讀','Harbor Collective','design']:
  start()
  if kind=='design':go()
  else:btn(kind)
  btn('更多');click('設定');click('權限與例外');wait(180);full();wait(260)
  boxes=t.locator('main.preferences section section [role=switch]');assert boxes.count()>12
  n=0
  for v in boxes.all():
   if not v.is_enabled():continue
   old=v.get_attribute('aria-checked');v.click();wait(60);assert v.get_attribute('aria-checked')!=old;v.click();wait(55);assert v.get_attribute('aria-checked')==old;n+=1
  print(kind,n,flush=True)
  if t.locator('.save').count():click('還原')
  leave()
def dialogKeys():
 start();settings();click('聊天與輸入');click('管理標籤')
 for _ in range(8):
  dialog().locator('h3').click(button='right');t.locator('dialog .popup').wait_for();t.keyboard.press('Escape');wait(160);assert dialog().count() and not t.locator('.popup').count()
for f in [dialogKeys,cycle,perm]:
 clean();run(f.__name__,f)
print('ERRORS',errors,failures)
assert not failures and not errors
