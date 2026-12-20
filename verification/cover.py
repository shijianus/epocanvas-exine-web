exec(open('profiles.py').read().split('for fn in [contact')[0])
def tab(i):
 x=t.locator('.folioTabs button').nth(i)
 x.click();wait(120);assert x.get_attribute('aria-pressed')=='true'
def selfPage():
 t.locator('.account button.line').click();click('我的主頁');wait(250)
def edit():
 t.locator('.folioPrint button').click();wait(240)
def save():
 dialog().locator('footer .primary').click();wait(650)
def custom():
 start();selfPage();edit();click('庭園');click('取消');assert txt('自訂封面').count()
 edit();file=dialog().locator('[type=file]')
 file.set_input_files({'name':'bad.png','mimeType':'image/png','buffer':b'abc'});wait(250);check('無法讀取');save();assert dialog().count()
 file.set_input_files('../clean/products/web/rebuild/art/blue.png' if Path('../clean').exists() else next(f for f in ['../../sync/repo/EpoCanvas-Web/products/web/rebuild/art/blue.png','../EpoCanvas-Web/products/web/rebuild/art/blue.png'] if Path(f).exists()))
 t.wait_for_selector('canvas')
 dialog().locator('[type=range]').first.press('End');dialog().locator('[type=range]').nth(1).press('Home')
 visible('Crop');save()
 assert t.locator('.folioPrint img').count()
 visible('Custom')
 t.get_by_role('switch').click();assert not t.locator('.folioPrint img,.folioPrint button').count()
 start(actor='grace');selfPage();assert not t.locator('.folioPrint img').count()
 start();selfPage();assert t.locator('.folioPrint img').count()
 edit();click('移除封面，還原預設');save();assert txt('自訂封面').count() and not t.locator('.folioPrint img').count()
def categories():
 start();send('一起讀 https://example.org/river 與 https://example.net/walk。');title()
 assert not t.locator('.folioPrint button').count()
 tab(1);visible('Media');assert t.locator('.folioPhoto').count() and '河濱散步.zip' not in main()
 tab(2);visible('Files');assert not t.locator('.folioPhoto').count()
 click('河濱散步.zip');check('檔案詳細資料')
 with t.expect_download() as info: click('下載')
 assert Path(info.value.path()).stat().st_size>0
 click('返回原訊息');wait();assert t.locator('.hit').count();btn('返回')
 assert t.locator('.folioTabs button').nth(2).get_attribute('aria-pressed')=='true'
 tab(3);assert t.locator('.folioColumns>div:first-child .folioItem:not(.folioQuote)').count()==2
 f=t.locator('.folioFind input').first;f.fill('example.net');visible('Links');assert t.locator('.folioColumns>div:first-child .folioItem').count()==1 and 'example.org' not in main()
 click('example.net');visible('Link')
 assert dialog().locator('a').get_attribute('href')=='https://example.net/walk'
 t.context.grant_permissions(['clipboard-read','clipboard-write']);click('複製網址');assert t.evaluate('navigator.clipboard.readText()')=='https://example.net/walk'
 click('返回原訊息');wait();assert 'example.net' in t.locator('.hit').first.inner_text()
 btn('返回');assert f.input_value()=='example.net'
 f.fill('no-match');check('沒有相符項目');t.locator('.folioFind button').first.click();click('example.org');btn('關閉');tab(0)
def roster():
 start();enter('週末走讀');title()
 edit();click('庭園');save();check('更換封面')
 f=t.locator('.folioRelations input');f.fill('Grace');visible('Members');assert t.locator('.folioRelations .folioItem').count()==1
 t.locator('.folioRelations .folioItem').click();check('個人資料');btn('返回');assert f.input_value()=='Grace'
 f.fill('xxx');check('找不到符合');f.fill('');btn('返回');go();title();check('自訂封面');edit();click('聲音');save();check('更換封面');edit();action('revoke');assert not dialog().count()
 start(actor='grace');enter('週末走讀');title();assert not t.locator('.folioPrint button').count()
def firstContact():
 start();btn('封存的對話');btn('Yuna Wu');title();tab(3);check('尚未分享連結')
 click('置頂對話');wait();check('取消置頂');click('移回對話清單');wait();check('封存對話');assert t.locator('.normal .thread').count()>1
 click('送出聯絡人申請');click('確認');wait();check('取消申請');visible('Invited')
 click('前往對話');assert t.locator('.compose').count()
 start();enter('週末走讀');box(320,650);title();tab(2);visible('NarrowFiles');edit();visible('NarrowCrop');click('取消')
def blank():
 start();btn('封存的對話');btn('Yuna Wu');t.locator('.bubble').first.click(button='right');click('刪除本機副本');click('刪除');wait();title();visible('Empty')
 assert '可以認識' not in main() and '近期對話' not in main()
 click('私人備註');t.fill('[name=note]','週末市集');click('儲存');wait();check('週末市集')
 click('前往對話');send('您好');title();check('您好')
for fn in [categories,blank,custom,roster,firstContact]:
 box(1440,900);clean();run(fn.__name__,fn)
print('ERRORS',errors,failures)
assert not errors and not failures
