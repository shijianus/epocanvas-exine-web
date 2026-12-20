exec(open('version.py').read().split('for fn in [callTest')[0])
def manage():
 clean();start();enter('週末走讀');btn('更多');click('設定')
 edit=t.locator('.sheetBar .action');save=t.locator('.sheetBar .primary')
 edit.click();t.fill('input[name=bio]','一起去海邊');click('自訂圖示');btn('sun');save.click();wait(630);check('一起去海邊')
 click('安全與審核');edit.click();t.select_option('[aria-label=慢速模式]','10');click('角色');click('安全與審核');assert t.input_value('[aria-label=慢速模式]')=='0'
 edit.click();assert t.input_value('[aria-label=慢速模式]')=='10';save.click();wait(500)
 click('角色');edit.click();click('新增角色');t.fill('.inlineForm [name=name]','走讀策展');t.locator('.inlineForm footer .primary').click();wait(200);snap('Role');save.click();wait(560);leave();btn('更多');click('設定');click('角色');check('走讀策展')
 click('安全與審核');assert t.input_value('[aria-label=慢速模式]')=='10'
def interrupt():
 clean();start();btn('視訊通話');wait(500);start();title();click('操作記錄');wait(400);check('上次通話中斷')
def revoke():
 clean();start();go();btn('更多');click('設定');click('通知');t.locator('.sheetBar .action').click();t.locator('main [role=switch]').first.click();action('revoke');assert not t.locator('.sheetBar').count()
for fn in [manage,interrupt,revoke]:run(fn.__name__,fn)
print(failures,errors);assert not failures and not errors
