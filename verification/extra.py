exec(open('deep.py').read().split('for fn in [security')[0])
start();t.mouse.move(1350,8);shot('R-Home');btn('封存的對話');shot('R-Archive');btn('回到對話');btn('附件');shot('R-Add');t.keyboard.press('Escape')
btn('個人設定');click('聊天與輸入');click('管理標籤');shot('R-Tags');btn('關閉');leave()
btn('Harbor Collective');click('design');typebox('稍後補上');btn('更多');click('設定');click('權限與例外');full();t.locator('[placeholder="尋找權限"]').fill('發送');shot('R-Scope');leave();assert t.input_value('textarea')=='稍後補上'
btn('Maya Chen');btn('語音通話');wait(670);shot('R-Call');btn('掛斷')
t.set_viewport_size({'width':360,'height':720});btn('表情');shot('R-SmallEmoji');t.keyboard.press('Escape');wait();t.locator('.bubble').last.click(button='right');shot('R-SmallContext')
print('OK extra')
