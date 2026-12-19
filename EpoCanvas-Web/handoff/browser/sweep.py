exec(open('check.py').read().split('for fn in [search')[0])
errors=[]
t.on('pageerror',lambda e:errors.append(str(e)))
def tabs(scope):
 nav=t.locator('aside.settings .row')
 items=nav.all_inner_texts()
 for i,title in enumerate(items):
  nav.nth(i).click();wait(85)
  assert t.locator('main.preferences > section').inner_text().strip()
  assert not t.locator('aside.side').count()
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  print(scope,title,t.locator('main.preferences h2').first.inner_text(),flush=True)
  if title in ['邀請與審核','空間與頻道','隱私與例外','安全與審核','成員','應用與指令','音訊與視訊','角色','通知','聯絡人與申請']:
   shot('S-'+scope+'-'+str(i))
 leave()
start();settings();tabs('Account');btn('更多');click('設定');tabs('Chat')
btn('週末走讀');btn('更多');click('設定');tabs('Room')
btn('Harbor Collective');btn('組織選單');t.get_by_role('menuitem',name='組織設定').click();tabs('Group')
click('design');btn('更多');click('設定');tabs('Channel')
t.set_viewport_size({'width':390,'height':844});btn('更多');click('設定');click('權限與例外');shot('34-PhoneRights');btn('關閉設定');check('design')
assert not errors,errors
print('OK sweep')
