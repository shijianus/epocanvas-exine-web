exec(open('deep.py').read().split('\ncleanStart()')[0])
def entry(scope):
 if scope=='Group':
  btn('Harbor Collective');btn('組織選單');t.get_by_role('menuitem',name='組織設定').click()
 else:
  if scope=='Channel':btn('Harbor Collective');click('design')
  else:btn('週末走讀')
  btn('更多');click('設定')
 click('邀請與審核')
for scope in ['Group','Room','Channel']:
 cleanStart();entry(scope);editing()
 f=t.locator('.inviteFields');f.locator('[name=name]').fill('冬至讀書會');f.locator('[name=days]').fill('6')
 click('加入草稿');wait(150);check('冬至讀書會');assert not t.locator('dialog').count()
 save();assert t.locator('.sheetBar[data-edit=false]').count()
 start();entry(scope);check('冬至讀書會');print(scope,'PASS save and reopen')
b.close()
