exec(open('cover.py').read().split('for fn in [categories')[0])
picture=next(f for f in ['../clean/products/web/rebuild/art/haze.png','../../sync/repo/EpoCanvas-Web/products/web/rebuild/art/haze.png','../EpoCanvas-Web/products/web/rebuild/art/haze.png'] if Path(f).exists())
def publish(scope,upload=True,asset='haze'):
 edit()
 if upload:
  dialog().locator('[type=file]').set_input_files(picture.replace('haze.png',asset+'.png'));t.wait_for_selector('.proof canvas')
 dialog().locator('select').select_option(scope);wait(100)
 if scope=='everyone' and upload:visible('Audience')
 save();assert not dialog().count()
def allowed(expect=True):
 wait(160)
 assert bool(t.locator('.folioPrint img').count())==expect,main()[:100]
 if expect:assert t.locator('.folioPrint img').evaluate('e=>e.complete&&e.naturalWidth===960')
def visit(actor):
 start(actor=actor);btn('Alex Lin');title();assert not t.locator('.folioPrint button').count()
def exceptions(allow):
 settings();click('隱私與例外');click('編輯');area=t.locator('.audience').filter(has_text='個人封面');area.locator('summary').click();area.locator('details select[aria-label="Maya Chen"]').select_option(allow);t.locator('.sheetBar .primary').click();wait();leave()
def personal():
 start();selfPage();publish('everyone');allowed()
 from base64 import b64decode
 if Path('../art-local').exists():Path('../art-local/shared.jpg').write_bytes(b64decode(t.locator('.folioPrint img').get_attribute('src').split(',')[1]))
 t.get_by_role('switch').click();allowed();visible('GuestPublic')
 visit('maya');allowed();visible('MayaSeesAlex')
 start();exceptions('no');visit('maya');allowed(False);visible('Denied')
 start();selfPage();publish('nobody',False);t.get_by_role('switch').click();allowed(False)
 start();exceptions('yes');visit('maya');allowed()
 visit('grace');allowed(False)
 start();title();click('封鎖');click('確認');wait()
 visit('maya');allowed(False)
def shared():
 start();enter('週末走讀');title();publish('members',asset='river')
 btn('返回');go();title();publish('members',asset='blue')
 start(actor='maya');enter('週末走讀');title();allowed();visible('RoomMember')
 if Path('../art-local').exists():Path('../art-local/RoomMember.jpg').write_bytes(__import__('base64').b64decode(t.locator('.folioPrint img').get_attribute('src').split(',')[1]))
 assert not t.locator('.folioPrint button').count()
 btn('返回');go();title();allowed();visible('ChannelMember')
 if Path('../art-local').exists():Path('../art-local/ChannelMember.jpg').write_bytes(__import__('base64').b64decode(t.locator('.folioPrint img').get_attribute('src').split(',')[1]))
 assert not t.locator('.folioPrint button').count()
 action('revoke');assert not t.locator('.folioPrint').count()
 start(actor='grace');go('一般討論');assert not t.locator('.channel').filter(has_text='design').count()
 start();enter('週末走讀');title();publish('owner',False)
 start(actor='maya');enter('週末走讀');title();allowed(False)
def live():
 start();selfPage();publish('contacts')
 observer=t.context.new_page();observer.set_default_timeout(18000)
 observer.goto(os.environ['EPO_TEST_URL']);observer.select_option('[name=actor]','maya');observer.get_by_text('進入工作區',exact=True).click()
 observer.get_by_title('Alex Lin',exact=True).click();observer.locator('main header button.line').click()
 img=observer.locator('.folioPrint img');img.wait_for()
 publish('nobody',False);img.wait_for(state='detached')
 publish('everyone',False);img.wait_for()
 edit();click('移除封面，還原預設');save();img.wait_for(state='detached');observer.close()
def carousel():
 start();go('攝影與影片');title();tab(1);t.locator('.folioPhoto').first.click()
 btn('下一項');wait();visible('Next');check('2 / 3');btn('上一項');check('1 / 3');btn('關閉');tab(0)
 start();btn('封存的對話');btn('Yuna Wu');title();visible('NewContact')
 with t.expect_file_chooser() as fc:click('選擇媒體')
 fc.value.set_files(picture);wait();assert t.locator('.compose').count();check('待傳送')
 assert not t.locator('.bubble img').count()
 print('No automatic send')
for fn in [personal,shared,live,carousel]:
 box(1440,900);clean();run(fn.__name__,fn)
print('ERRORS',errors,failures)
assert not errors and not failures
