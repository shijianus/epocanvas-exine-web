exec(open('cover.py').read().split('for fn in [categories')[0])
t.set_default_timeout(4000)
def clean():
 box(1440,900)
 t.goto(os.environ['EPO_TEST_URL']);t.evaluate('localStorage.clear()')
def snap(label):
 wait(140);shot('E-'+label)
 assert t.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
def stripe(sel):
 assert t.locator(sel+' .selectionStripe').first.evaluate("e=>Math.abs(e.getBoundingClientRect().height-e.parentNode.getBoundingClientRect().height)<1&&getComputedStyle(e).clipPath==='none'")
def callTest():
 clean();start();stripe('.normal');btn('視訊通話');wait(480);snap('Private')
 ps=t.locator('.participants .person');assert ps.count()==2
 ps.last.click();assert 'Alex' in ps.first.inner_text()
 t.select_option('[aria-label=副畫面大小]','36');click('並排');snap('Tiles');ps.last.click();btn('開啟麥克風');wait(300);btn('攝影機');wait(300);click('操作記錄');snap('Events');assert t.locator('.frameRows details').count()>=6
 with t.expect_download() as download:t.locator(".frameRows button").click()
 download.value.save_as("sample-frames.json")
 btn('掛斷');wait(220);start(actor='maya');enter('Alex Lin');title();click('操作記錄');wait(400);check('結束');snap('Peer')
 start();title();click('操作記錄');wait(300);check('結束')
 t.evaluate("""()=>{let k=Object.keys(localStorage).find(k=>k.startsWith('epo:frames:')&&k.endsWith(':1'));localStorage.setItem(k,localStorage.getItem(k).replace('"seq":1','"seq":8'))}""")
 click('操作記錄');click('操作記錄');wait(250);check('記錄不完整');snap('Broken')
def groupTest():
 clean();start();typebox('保留文字');enter('Harbor Collective');assert t.locator('textarea').input_value()=='保留文字';stripe('.rail');snap('Directory')
 t.locator('.spaceLine .space').first.click();assert t.locator('main .identity').count()
 click('design');stripe('.channels');title();snap('Channel');btn('返回');click('每週會議');click('加入語音');wait(410);snap('Meeting')
 ps=t.locator('.participants .person');assert ps.count()>=3;target=ps.last.inner_text();ps.last.click();assert ps.first.inner_text()==target;click('並排');snap('Grid');btn('掛斷');btn('回到列表');enter('週末走讀');title();snap('Room')
def searches():
 clean();start('history');find('');assert t.locator('.results .row').count()==5
 snap('Recent')
 for i in range(1,12):
  t.locator('.choices.fine button').nth(i).click();wait(190)
  rows=t.locator('.results .row');assert rows.count()==5,(i,rows.count());assert not t.locator('.results em').count() and t.locator('.matchTop svg').count()==5
  assert t.locator('.matchTop b').evaluate_all('''rows=>rows.every(e=>{const a=e.querySelector("i").getBoundingClientRect(),b=e.querySelector("span").getBoundingClientRect();return a.right<b.left&&Math.abs(a.top+a.height/2-b.top-b.height/2)<=1})''')
  t.locator('.moreDays').click();wait(120);assert rows.count()>=12
  if i==2:
   t.locator('.jumpDays summary').click();t.locator('.jumpDays button').nth(6).click();wait(150);snap('Dates')
   assert t.locator('.results').evaluate('e=>e.scrollTop')>0
   t.locator('.dayRail button').nth(1).click();wait(160);assert t.locator('.dayRail button').nth(1).get_attribute('aria-current')=='date'
 find('河岸');assert t.locator('.results h2').count()>=5
 box(390,844);snap('SearchMobile')
def sheet():
 clean();start();settings();snap('Identity');t.locator('.sheetBar .action').click()
 t.fill('input[name=bio]','草稿一');click('外觀');snap('Locked');assert t.locator('.themes button').first.is_disabled()
 t.locator('.sheetBar .action').click();t.locator('.themes button').nth(1).click();snap('Draft');leave()
 assert t.locator('body').get_attribute('data-dark')=='false'
 start();settings();t.locator('.sheetBar .action').click();assert t.input_value('input[name=bio]')=='草稿一'
 t.locator('.sheetBar .primary').click();wait(320);click('外觀');click('繼續編輯');t.locator('.sheetBar .primary').click();wait(380);leave()
 start();assert t.locator('body').get_attribute('data-dark')=='true';settings();check('草稿一');click('隱私與例外');click('編輯');t.locator('.audience summary').first.click();t.locator('.audience details select').first.select_option('no');snap('Audience');assert not dialog().count();click('捨棄草稿');leave()
 start(actor='maya');settings();assert not txt('繼續編輯').count()
def perms():
 clean();start();right();click('編輯');full();t.fill('[aria-label=Level]','54');snap('Permissions');leave();right();click('編輯');assert t.input_value('[aria-label=Level]')=='54'
 t.locator('.sheetBar .primary').click();wait(140);assert not dialog().count();snap('Review');click('確認儲存');wait(400);leave();right();assert t.input_value('[aria-label=Level]')=='54'
def profileTest():
 clean();start();title();snap('Profile');box(390,844);snap('Mobile');click('視訊');wait(500);snap('CallMobile')
import sys
for fn in [callTest,groupTest,searches,sheet,perms,profileTest]:
 if not sys.argv[1:] or fn.__name__ in sys.argv: run(fn.__name__,fn)
print(failures,errors);assert not failures and not errors
b.close();pw.stop()
