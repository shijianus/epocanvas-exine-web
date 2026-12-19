exec(open('deep.py').read().split('for fn in [security')[0])
t.set_default_timeout(20000)
def title():t.locator('main header button.line').click(); wait(210)
def main():return t.locator('main').inner_text()
def box(w,h):t.set_viewport_size(dict(width=w,height=h));wait(160)
def visible(name):
 t.mouse.move(1,1);shot('P-'+name)
 bad=t.locator('.folioProfile,.folioSheet,.folioIdentity,.folioColumns,.folioActions,.folioScroll').evaluate_all('els=>els.filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>[el.className,el.clientWidth,el.scrollWidth])')
 assert not bad,bad
 print(name,'OK')
def contact():
 start();typebox('保留的草稿');title();visible('Contact');check('共同空間')
 t.locator('.folioPhoto').first.click();visible('Photo');click('返回原訊息');wait();assert t.locator('.hit').count()
 btn('返回');check('共同空間')
 t.locator('.folioItem').filter(has_text='河濱散步.zip').click();check('檔案詳細資料');btn('關閉')
 t.locator('.folioQuote').first.click();wait();assert t.locator('.hit').count();btn('返回')
 t.locator('.folioItem').filter(has_text='週末走讀').click();check('上次傍晚');btn('返回');check('共同空間')
 click('私人備註');t.fill('[name=note]','帶一本書');click('儲存');wait();check('帶一本書')
 click('訊息');assert t.locator('.compose textarea').input_value()=='保留的草稿'
def spaces():
 start();enter('週末走讀');title();visible('Room');t.locator('.folioItem').filter(has_text='Grace Yu').click();check('共同空間');btn('返回');check('房間資料')
 click('權限');check('權限與例外');leave();check('房間資料');click('開啟房間');go();title();visible('Channel')
 click('通知');leave();check('頻道資料');btn('頻道設定');leave();check('頻道資料');action('revoke');assert '橋上的日落' not in t.locator('body').inner_text() and not t.locator('.folioProfile').count()
 start();go('攝影與影片');title();visible('Gallery')
 start();go('公告');title();check('目前僅能閱讀');visible('ReadOnly')
 start();go('introductions');title();visible('Disclosure');assert not t.locator('.folioQuote').count();click('查看風險');btn('關閉')
def own():
 start();t.locator('.account button.line').click();click('我的主頁');visible('Self')
 click('編輯個人資料');t.fill('[name=bio]','私密內容');click('儲存');wait();assert '私密內容' in main()
 t.get_by_role('switch').click();visible('Visitor');assert '私密內容' not in main() and '我的空間' not in main() and '線上' not in main() and not t.locator('.folioIdentity .avatar').evaluate('e=>e.style.backgroundImage')
 t.get_by_role('switch').click();click('隱私設定');t.locator('.audience select').nth(9).select_option('everyone');wait();leave();t.get_by_role('switch').click();assert '私密內容' in main()
def responsiveProfiles():
 start();title()
 for w,h in [(1920,1080),(1366,768),(1024,768),(768,900),(390,844),(320,640)]:box(w,h);visible(str(w))
 t.locator(".folioSkip").click();wait(160);assert t.locator(".folioRelations").bounding_box()["y"] <400;visible("Skip")
 box(1440,900);btn('返回');settings();click('外觀');t.locator('.themes button').nth(1).click();leave();title();visible('Dusk');btn('返回');enter('週末走讀');title();box(390,844);visible('MobileRoom');box(1440,900);btn('返回');settings();click('外觀');t.locator('.themes button').nth(2).click();leave();go();title();visible('Contrast')
 box(390,844);visible('MobileChannel');box(1440,900);btn('返回');settings();click('語言與無障礙');t.locator('.preferences select').select_option('en');t.locator('[type=range]').focus();t.keyboard.press('End');wait();btn('Close settings');title();box(390,844);visible('Large')
for fn in [contact,spaces,own,responsiveProfiles]:
 box(1440,900);clean();run(fn.__name__,fn)
print('ERRORS',errors,failures)
assert not errors and not failures
