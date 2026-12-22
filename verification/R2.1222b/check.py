exec(open('review.py').read().split('\nstart()')[0])
def wait(ms=500):t.wait_for_timeout(ms)
def find(s):t.locator('.find input').focus();t.locator('.find input').fill(s);wait(245)
def action(scene,r='design'):t.evaluate("([scenario,resource])=>window.dispatchEvent(new CustomEvent('epo-scenario',{detail:{scenario,resource}}))",[scene,r]);wait(160)
def typebox(s):t.locator('.compose textarea').fill(s)
def check(seek):assert seek in t.locator('body').inner_text(),seek
def dialog():return t.locator('dialog')
def send(s):typebox(s);btn('傳送');wait()
def settings():btn('個人設定')
def leave():btn('關閉設定')
def enter(a):btn(a);wait(130)
def right():enter('週末走讀');btn('更多');click('設定');click('權限與例外')
def full():t.get_by_role('switch',name='完整權限模式').click()
def go(a='design'):enter('Harbor Collective');click(a)
failures=[]
def run(name,fn):
 try:fn();print('OK',name,flush=True)
 except Exception as e:
  import traceback;traceback.print_exc(limit=2)
  failures.append(name);print('FAIL',name,str(e)[0:320],flush=True);t.screenshot(path='err'+name+'.png')
def search():
 start();typebox('暫存草稿');find('河濱');t.locator('.results .row').first.click();wait();assert t.locator('.hit').count();t.locator('.hit .file').click();check('檔案詳細資料');shot('18-File');click('返回原訊息');btn('返回');wait(250);assert t.locator('.find input').input_value()=='河濱';btn('結束搜尋');assert t.locator('textarea').input_value()=='暫存草稿'
 # Compact history fits the 900px viewport. Require real overflow before testing restoration.
 original=t.viewport_size
 t.set_viewport_size(dict(width=1440,height=650));wait(240)
 flow=t.locator('.flow')
 assert flow.evaluate('e=>e.scrollHeight-e.clientHeight>48')
 flow.evaluate('e=>e.scrollTop=30');wait(130);before=flow.evaluate('e=>e.scrollTop')
 assert abs(before-30)<1
 settings();click('外觀');leave();wait(180);after=flow.evaluate('e=>e.scrollTop')
 print('scroll before and after settings',before,after)
 assert abs(after-30)<3
 t.set_viewport_size(original);wait(200)
 find('光線很適合');t.locator('.results .row').first.click();wait();check('design');assert t.locator('.hit').count();action('revoke');assert '光線很適合' not in t.locator('body').inner_text()
def conflict():
 start('conflict');right();t.fill('[aria-label=Level]','50');full();full();assert t.input_value('[aria-label=Level]')=='50'
 t.locator('.save .primary').click();click('確認儲存');wait();check('版本衝突');shot('19-Conflict');click('保留草稿並重核');t.locator('.save .primary').click();click('確認儲存');wait();click('操作記錄');check('權限與策略');click('權限與例外');assert t.input_value('[aria-label=Level]')=='50'
 t.fill('[aria-label=Level]','45');leave();check('尚未儲存');click('放棄變更');wait();assert t.locator('.app .settings').count()==0
def ack():
 start();go('introductions');assert not t.locator('textarea').count();click('查看風險');shot('20-Consent');dialog().locator('[name=readRisk]').check();click('我已知情並接受，繼續參與');wait();typebox('暫時不送出');t.locator('button.notice').click();btn('關閉');assert t.input_value('textarea')=='暫時不送出';action('epoch');assert not t.locator('textarea').count()
def msgs():
 start('failure');send('一次失敗');click('未傳送 · 重試');wait();check('一次失敗')
 start('uncertain');send('未知結果');click('結果不明 · 核對原操作');wait();assert t.locator('.flow .bubble').filter(has_text='未知結果').count()==1
 t.locator('.flow .bubble').filter(has_text='未知結果').click(button='right');click('撤回');dialog().get_by_text('撤回',exact=True).click();wait();check('撤回了一條訊息')
 send('刪除測試');t.locator('.flow .bubble').filter(has_text='刪除測試').click(button='right');click('刪除本機副本');t.check('input[name=notify]');click('刪除');wait();check('刪除了一條訊息')
 start(actor='maya');btn('Alex Lin');check('刪除測試');check('刪除了一條訊息')
def tags():
 start();settings();click('聊天與輸入');click('管理標籤');click('新增標籤');t.fill('[name=name]','週五');t.check('[value=maya]');click('儲存');wait();check('週五');dialog().get_by_title('上移').last.click();wait(200);btn('關閉');leave();t.locator('.tags button').filter(has_text='週五').click();assert t.locator('.thread').count()==1;settings();click('聊天與輸入');click('管理標籤');t.locator('.row').filter(has_text='週五').get_by_title('刪除').click();click('刪除');wait();leave();btn('Maya Chen')
def files():
 start();data=dict(name='notes.txt',mimeType='text/plain',buffer=b'notes')
 t.locator('.composer input[type=file]').set_input_files(data);wait();check('notes.txt');assert '檢視拖入' not in t.locator('body').inner_text()
 t.locator('main').evaluate("""el=>{let d=new DataTransfer;d.items.add(new File(["test"],"note2.txt"));el.dispatchEvent(new DragEvent("drop",{dataTransfer:d,bubbles:true}))}""")
 check('待傳送');btn('傳送');wait();check('note2.txt')
 btn('附件');click('活動');click('投票');t.fill('[name=text]','出發時間');t.fill('[name=a]','10:00');t.fill('[name=b]','11:00');click('發佈');wait();check('出發時間');click('11:00');wait();click('截止');click('確認');wait();check('已截止')
def edit():
 start();settings();click('編輯資料與狀態');t.fill('[name=bio]','新簡介');click('儲存');wait();check('新簡介');click('我的主頁與訪客視角');t.locator('[role=switch]').click();btn('返回');btn('封存的對話');btn('Yuna Wu');t.locator('header .line').click();click('送出聯絡人申請');click('確認');wait();check('取消申請');click('私人備註');t.fill('[name=note]','私人');click('儲存');wait();check('私人');click('封鎖');click('確認');wait();check('解除封鎖')
def role():
 start();go();btn('更多');click('設定');click('角色');click('新增角色');t.fill('[name=name]','影像小組');t.check('input[value=maya]');click('儲存');wait();check('影像小組');click('權限與例外');t.locator('.subject select').select_option('maya');full();t.locator('input[placeholder=尋找權限]').fill('照片');t.get_by_role('switch',name='照片',exact=True).click();t.locator('.save .primary').click();click('確認儲存');wait();start(actor='grace');go('一般討論');assert not t.locator('.channel').filter(has_text='design').count();find('光線很適合');check('找不到相符項目')
def icon():
 start('failure');enter('週末走讀');btn('更多');click('設定');click('自訂圖示');btn('star');wait();assert dialog().is_visible();btn('star');wait();assert not dialog().count();click('自訂圖示');action('lose','walk');assert not dialog().count()
def responsive():
 start();t.set_viewport_size({'width':1024,'height':768});go();shot('21-Tablet')
 t.set_viewport_size({'width':1366,'height':768});btn('Maya Chen');btn('語音通話');wait();shot('22-Voice');btn('掛斷')
 settings();click('語言與無障礙');t.locator('.preferences select').select_option('en');t.locator('[type=range]').focus();t.keyboard.press('End');wait();shot('23-Large');btn('Close settings');t.set_viewport_size({'width':390,'height':844});shot('24-LargePhone')
def meeting():
 start();go('每週會議');click('加入語音');wait();click('design');settings();t.locator('.dock button').first.click();check('視訊排列');find('河濱');t.locator('.results .row').first.click();t.locator('.dock button').first.click();check('視訊排列');click('會議文字');shot('25-CallChat');action('offline');check('重新連線中');action('online');btn('掛斷')
def clean():
 start();t.evaluate("localStorage.clear()")
for fn in [search,conflict,ack,msgs,tags,files,edit,role,icon,meeting,responsive]:
 clean();run(fn.__name__,fn)

assert not failures,failures
