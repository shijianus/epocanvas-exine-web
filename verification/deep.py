exec(open('check.py').read().split('for fn in [search')[0])
from pathlib import Path
import json
Path('deep').mkdir(exist_ok=True)
t.set_default_timeout(20000)
errors=[]
t.on('pageerror',lambda e:errors.append(str(e)))
def snap(name):
 wait(200)
 assert t.locator('body').inner_text().strip()
 assert t.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 assert t.evaluate('Array.from(document.querySelectorAll("dialog[open]")).every(d=>{let r=d.getBoundingClientRect();return r.top>=-1 && r.bottom<=innerHeight+1 && r.left>=-1 && r.right<=innerWidth+1})')
 t.screenshot(path='deep/'+name+'.png')
 print('PAGE',name,flush=True)
def security():
 start();settings();click('安全與裝置');wait(210)
 panel=t.locator('main.preferences section').first
 rows=panel.locator('.row')
 names=rows.all_inner_texts();print(names)
 for i,n in enumerate(names):
  rows.nth(i).click();wait(180);snap('security-'+str(i))
  if i<4:
   assert dialog().is_visible()
   btn('關閉')
   continue
  if txt('撤銷裝置').is_visible():
   for z in ['撤銷裝置','撤銷並要求清除']:
    click(z);snap(z);btn('關閉')
  if '還原' in n:
   click('檢查備份資格 · SHBF');wait(240);click('檢查隔離備份');wait(2200);snap('backup')
   if txt('準備還原').is_visible():
    click('準備還原');snap('restore')
  if '密鑰' in n:
   click('檢視復原練習');click('開始核對')
   for key in '✳◆◉▲▣':click(key)
   wait(300);check('順序正確');snap('practice')
  if '託管' in n:click('檢查帳號資格');snap('mihr')
  if '遷移' in n:click('檢查來源');click('準備新裝置');click('確認切換');snap('cutover');btn('關閉')
  click('安全總覽')
 leave()
def new():
 for item in ['私聊','使用邀請碼加入','建立 Room','建立 Group','聯絡人與申請']:
  start();btn('新增對話');click(item);snap(item)
  if dialog().is_visible():btn('關閉')
  else:leave()
def message():
 start();send('實際操作');a=t.locator('.flow .bubble').filter(has_text='實際操作').last;a.hover()
 a.locator('..').get_by_title('回覆').click();typebox('已收到');snap('reply');btn('傳送');wait();a.click(button='right');snap('context');click('編輯');typebox('實際操作2');btn('傳送');wait();check('實際操作2');btn('附件');click('活動');click('接龍');snap('signup');t.fill('[name=text]','戶外寫生');click('發佈');wait();check('戶外寫生')
def privateCall():
 start();btn('語音通話');wait(750);btn('開啟麥克風');wait(550);btn('靜音');btn('攝影機');wait(600);snap('camera');btn('攝影機');btn('音訊');snap('output');btn('關閉');btn('週末走讀');snap('other-chat');btn('Maya Chen');btn('掛斷')
def nav():
 start()
 titles=t.locator('.thread').evaluate_all('a=>a.map(n=>n.title)')
 print('objects',titles)
 for i,z in enumerate(titles):
  if not z:continue
  start();btn(z);snap('object-'+str(i))
 start();find('河濱');snap('search')
 print('filter',t.locator('aside').first.inner_text()[:200])
def pages():
 start();go();print('channels',t.locator('aside.side').inner_text())
 for key in ['design','每週會議','introductions','一般討論','公告','development','攝影與影片','作品展示']:
  start();go(key);snap(key);btn('更多');snap(key+'-more');t.keyboard.press('Escape')
def history():
 start();btn('附件');snap('attachment');t.keyboard.press('Escape')
 btn('表情');snap('emoji');t.keyboard.press('Escape');t.locator('.flow .bubble').first.click(button='right');snap('incoming');click('訊息詳細資料');snap('info');btn('關閉')
for fn in [security,new,message,privateCall,nav,pages,history]:
 clean();run(fn.__name__,fn)
print('ERRORS',errors,failures)
assert not failures and not errors
