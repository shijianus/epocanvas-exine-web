exec(open('review.py').read().split('\nstart()')[0])
print("Chromium",b.version)
start()
t.locator('textarea').fill('重建後的草稿')
start()
assert t.locator('textarea').input_value()=='重建後的草稿'
btn('傳送');t.wait_for_timeout(650)
assert t.locator('.bubble').filter(has_text="重建後的草稿").count()==1
btn('週末走讀')
btn('Harbor Collective')
click('design')
btn('個人設定');click('外觀');btn('關閉設定')
assert t.locator('main header').inner_text().find('design')!=-1
print('OK draft, reload, send, Room, Group, Channel, settings, return')
t.goto('http://127.0.0.1:4197/')
assert t.get_by_text('重新連線',exact=True).is_visible(timeout=2500) or t.get_by_text('重新連線',exact=True).wait_for()==None
assert t.locator('.thread').count()==0
print('OK unbound integration')
b.close()
