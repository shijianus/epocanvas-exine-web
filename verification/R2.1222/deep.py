exec(open('check.py').read().split('for fn in [search')[0])
t.set_default_timeout(10500)
def cleanStart(mode='normal'):
 t.goto(os.environ['EPO_TEST_URL']);t.evaluate('localStorage.clear();sessionStorage.clear()');start(mode)
def invite():
 btn('週末走讀');btn('更多');click('設定');click('邀請與審核')
def save():
 t.locator('.sheetBar .primary').click();wait(700)
def editing():
 t.locator('.sheetBar .action').click()
def reset():
 click('編輯')
cleanStart()
invite();editing()
f=t.locator('.inviteFields');f.locator('[name=name]').fill('午後散步');f.locator('[name=days]').fill('3');f.locator('input[type=checkbox]').check()
click('成員');click('邀請與審核');editing()
assert f.locator('[name=name]').input_value()=='午後散步'
click('加入草稿');shot('InviteReview')
assert not t.locator('dialog').count()
assert t.locator('button[title="複製"]').last.is_disabled()
save()
assert t.locator('.sheetBar[data-edit=false]').count()
start();invite();check('午後散步');print('PASS invite in place, draft restore, save and reload')
click('編輯');f.locator('[name=name]').fill('失權不得保留');action('lose','walk');wait()
assert not t.locator('.preferences').count()
assert not t.evaluate("()=>Object.keys(localStorage).some(k=>k.includes('walk')&&k.startsWith('epo:sheet:'))")
print('PASS role loss clears input and exits editor')
cleanStart('conflict');right();editing()
t.locator('.accessCategory').first.locator('button').first.click()
t.locator('.accessList [role=switch]').first.click()
assert not t.locator('dialog').count()
shot('InPlaceRules')
t.locator('.sheetBar .primary').click();click('確認儲存');wait(950);check('版本衝突');shot('Conflict')
click('保留草稿並重核');wait()
t.locator('.sheetBar .primary').click();click('確認儲存');wait(950);click('操作記錄')
check('權限與策略')
print('PASS permissions within group, conflict review, rebase and persisted audit')
cleanStart()
settings();click('隱私與例外');click('編輯')
for i in range(13):
 d=t.locator('.audience details').nth(i);d.locator('summary').click()
 sel=d.locator('select').first
 sel.select_option('no');assert sel.input_value()=='no'
 d.locator('summary').click()
save();start();settings();click('隱私與例外')
assert t.locator('.audience details select').evaluate_all("es=>es.filter(e=>e.value==='no').length")==13
print('PASS 13 inline exceptions persisted')
click('語言與無障礙');click('編輯');t.locator('main select').first.select_option('en');save()
click('Privacy');shot('English');assert t.get_by_role('switch',name='Share read receipts').is_disabled()
t.set_viewport_size({'width':390,'height':844});shot('EnglishMobile')
print('PASS English alternate language and responsive settings')
b.close()
