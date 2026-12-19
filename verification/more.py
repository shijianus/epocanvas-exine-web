exec(open('check.py').read().split('for fn in [search')[0])
from pathlib import Path
def sec():
 start();settings();click("安全與裝置");click("配對裝置");click("開始配對");check("核對並繼續");assert not t.locator('textarea').count()
 t.get_by_text('核對並繼續').first.click();click('匯入合成裝置資料');click('確認配對');wait();assert not t.locator('.welcome').count()
 settings();click('鎖定工作階段')
 check('已鎖定');assert not t.locator('textarea').count();click('解鎖本機體驗');wait();btn('Maya Chen')
def crop():
 start();go();btn('更多');click('設定');click('自訂圖示')
 t.locator('dialog input[type=file]').set_input_files('shots/01-Chat.png')
 wait();assert t.locator('canvas').count()==2;t.locator('dialog input[type=range]').first.press('ArrowRight');wait();click('套用');wait(700);assert not dialog().count();assert t.locator('.idbox img').count()==1
def geo():
 start();btn('附件');click('位置');click('允許定位');wait(500);check('無法定位')
 t.context.set_geolocation({'longitude':120.123456,'latitude':23.654321,'accuracy':987});t.context.grant_permissions(['geolocation'])
 click('重試');click('允許定位');wait();check('987');btn('關閉');assert '120.123' not in t.evaluate("JSON.stringify(localStorage)")
def large():
 start();t.emulate_media(reduced_motion='reduce',color_scheme='dark');t.set_viewport_size({'width':1920,'height':1080});shot('26-Wide')
 t.keyboard.press('Control+k');wait();assert t.locator('.find input').evaluate("e=>e===document.activeElement")
 find('not-a-match-長字串'*4);check('找不到相符項目');t.keyboard.press('Escape')
 t.set_viewport_size({'width':768,'height':900});shot('27-Narrow')
 t.set_viewport_size({'width':320,'height':660});btn('Maya Chen');typebox('測試長文字與輸入法'*22);shot('28-IME')
 assert t.locator('textarea').is_in_viewport() if hasattr(t.locator('textarea'),'is_in_viewport') else t.locator('textarea').bounding_box()['y']<660
 btn('返回');settings();click('外觀');shot('29-Settings320')
 t.set_viewport_size({'width':1440,'height':900})
def views():
 start();go('攝影與影片');shot('30-Media');click('作品展示');shot('31-Gallery');click('每週會議');click('加入視訊');wait();shot('32-Video');action('offline');shot('33-Lost');btn('掛斷')
def second():
 start(actor='maya');btn('Alex Lin');send('File recall');t.locator('.flow .bubble').filter(has_text='File recall').click(button='right');click('撤回');dialog().get_by_text('撤回',exact=True).click();wait()
 start();check('撤回了一條訊息');assert 'File recall' not in t.locator('body').inner_text()
def setup():
 start();btn('新增對話');click('建立 Room');t.fill('[name=name]','河畔日誌');click('建立');wait();check('河畔日誌')
for fn in [sec,crop,geo,large,views,second,setup]:
 t.set_viewport_size({'width':1440,'height':900});clean();run(fn.__name__,fn)

assert not failures,failures
