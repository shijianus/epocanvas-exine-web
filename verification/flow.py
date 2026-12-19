exec(open('deep.py').read().split('for fn in [security')[0])
t.set_default_timeout(20000)
start()
t.locator('.scope').click();t.get_by_role('menuitem',name='Room',exact=True).click();wait(300)
assert t.locator('.normal .thread').count()==1 and 'Maya Chen' in t.locator('main header').inner_text()
shot('R-RoomOnly')
t.locator('.scope').click();shot('R-ReturnAll');t.get_by_role('menuitem',name='全部',exact=True).click()
t.locator('.find input').click();wait(240)
assert 1<=t.locator('.results .row').count()<=5
shot('R-Visits')
find('河濱');shot('R-Query')
rows=t.locator('.results .row')
print(rows.all_inner_texts())
for name,word in [('File','河濱散步.zip'),('Room','河濱集合地點'),('Channel','河濱的光線很適合')]:
 row=rows.filter(has_text=word).first
 row.click();wait(500)
 assert t.locator('.hit').count()
 shot('R-Jump'+name)
 btn('返回');wait(300)
 assert t.locator('.find input').input_value()=='河濱'
btn('結束搜尋');wait(240)
assert not t.locator('.results').count() and not errors
print('OK flow')
