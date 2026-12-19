exec(open('profiles.py').read().split('for fn in [contact')[0])
t.set_default_timeout(20000)
def calls():
 start();title();click('語音通話');wait(700);assert t.get_by_title('掛斷').count();title();assert '回到通話' in main() and '視訊' not in main();click('回到通話');btn('掛斷')
 start();title();click('視訊');wait(700);btn('掛斷')
def narrow():
 start();enter('週末走讀');box(390,844);title();t.locator('.folioSkip').click();wait(320)
 before=t.locator('.folioScroll').evaluate('e=>e.scrollTop');assert before>0
 t.locator('.folioRelations .folioItem').filter(has_text='Grace Yu').click();check('個人資料');t.keyboard.press('Escape');wait(350);check('房間資料')
 assert abs(t.locator('.folioScroll').evaluate('e=>e.scrollTop')-before)<4
 t.locator('.folioRelations .action').click();check('成員');leave();btn('返回');assert t.locator('.compose').is_visible()
def sparse():
 start();btn('封存的對話');btn('Yuna Wu');title();visible('Unknown')
 assert '送出聯絡人申請' in main()
 assert not t.locator('.folioPhoto').count() and not t.locator('.folioRelations .folioItem').count()
def messageLife():
 start();send('臨時聚會記錄');title();assert '臨時聚會記錄' in main();btn('返回')
 t.locator('.bubble').filter(has_text='臨時聚會記錄').click(button='right');click('撤回');dialog().get_by_text('撤回',exact=True).click();wait();title();assert '臨時聚會記錄' not in main()
 btn('返回');send('本機移除測試');t.locator('.bubble').filter(has_text='本機移除測試').click(button='right');click('刪除本機副本');click('刪除');wait();title();assert '本機移除測試' not in main()
def negative():
 start();enter('週末走讀');title();btn('房間設定');check('房間設定');leave();check('房間資料')
 click('權限');leave();btn('返回');start();go();title();t.locator('.folioPhoto').click();check('檔案詳細資料');action('revoke');assert not dialog().count() and '橋上的日落' not in t.locator('body').inner_text()
for fn in [sparse,negative,calls,narrow,messageLife]:
 box(1440,900);clean();run(fn.__name__,fn)
print('ERRORS',errors,failures)
assert not errors and not failures
