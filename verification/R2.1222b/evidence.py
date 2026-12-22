"""Runs only on fresh localhost browser storage. IDs reference the R2.1222a JSONL inventory."""
import sys,os,json,re,time,pathlib,traceback
assert os.environ['EPO_TEST_URL'].startswith('http://127.0.0.1:')
exec(open('other.py').read().split('\nerrors=[]')[0])
t.set_default_timeout(18000)
cases={x['id']:x for x in json.load(open('cases.json'))}
target=dict(Channel='design',Room='walk',Group='harbor',Chat='maya',Account='alex')[kind]
errors=[]
t.on('pageerror',lambda e:errors.append(str(e)))
def done(ids,actual):
 for i in ([ids] if type(ids)==int else ids):
  assert not errors,errors
  x=cases[i];assert x['scope']==kind
  print('OK',i,actual)
  with open('results/%03d.json'%i,'w') as file:json.dump(dict(**x,verified=actual),file,ensure_ascii=False)
def state(expr):
 return t.evaluate("()=>{const db=JSON.parse(localStorage.getItem('epo:rebuild1:isolated:5'));const item=db.all.find(x=>x.id==='"+target+"'),p=db.prefs.alex;return "+expr+"}")
def openScope(page='',edit=False,clear=False):
 if clear:enterScope(kind)
 else:
  start()
  if kind=='Account':settings()
  elif kind=='Group':btn('Harbor Collective');btn('組織選單');t.get_by_role('menuitem',name='組織設定').click()
  else:
   if kind=='Room':btn('週末走讀')
   if kind=='Channel':btn('Harbor Collective');click('design')
   btn('更多');click('設定')
 if page:nav(page)
 if edit:editing()
def nav(s):
 t.locator('aside.settings').get_by_text(s,exact=True).first.click()
 assert main('.sheetHeading h2').inner_text()==s
def confirm(i=-1):
 t.locator('dialog footer button,.inlineForm footer button').nth(i).click()
 wait(470)
def saved():
 stored();wait(110)
def row(s):return main('button.row').filter(has_text=s).first
def sw(s):return t.get_by_role('switch',name=s,exact=True).first
def visible(s):txt(s).wait_for()
def permissions():
 j={'Channel':73,'Room':177,'Group':123}[kind]
 openScope('權限與例外',True,True)
 summary=main('details summary').first
 summary.click();check('成員等級');check('政策管理');check('管理員')
 summary.click();assert not txt('成員等級').is_visible()
 done(j,'管理員、成員等級與政策管理，收合隱藏')
 select=main('.subject select').first
 select.select_option('maya');full();rules=main('.accessRule')
 assert rules.count()==(49 if kind=='Group' else 67)
 search=main('input[placeholder]').last
 search.fill('管理');assert 0<rules.count()<49
 search.fill('');full();assert not rules.count()
 cats=main('.accessCategory > button')
 pending=[]
 for n,c in enumerate(cats.all()):
  name=c.inner_text().splitlines()[0];c.click()
  controls=main('.accessList [role=switch]');before=controls.evaluate_all("es=>es.map(e=>e.getAttribute('aria-checked'))");assert before
  click('全部允許');assert not main('.accessList [aria-checked=false]').count()
  click('全部禁止');assert not main('.accessList [aria-checked=true]').count()
  index=1 if n==0 else 0
  for i in range(len(before)):
   if (before[i]=='true')!=(i==index):controls.nth(i).click()
  expected=controls.evaluate_all("es=>es.map(e=>e.getAttribute('aria-checked'))")
  assert expected[index]!=before[index]
  pending.append((name,before,expected))
  c.click()
 storedReview()
 trans=state("Object.entries(item.policy).filter(([k])=>k.startsWith('maya:'))")
 assert len(trans)>=len(pending)
 openScope('權限與例外',True);select.select_option('maya')
 for n,(name,before,after) in enumerate(pending):
  c=cats.nth(n);c.click();actual=main('.accessList [role=switch]').evaluate_all("es=>es.map(e=>e.getAttribute('aria-checked'))")
  assert after==actual,(name,after,actual)
  c.click();done(j+3+n,'%s · Maya Chen · 批次允許和禁止，儲存、重載後 %d 條一致，允許數 %s → %s'%(name,len(after),before.count('true'),actual.count('true')))
 full();assert rules.count()==len(trans)
 select.select_option('default')
 assert not state("Object.keys(item.policy).some(k=>k.startsWith('default:'))")
 done(j+1,'Maya 限定寫入 %d 條，未覆蓋預設成員'%len(trans))
 done(j+2,'完整模式搜尋與簡潔模式互轉，重載核對 %d 條；模式僅當次檢視'%len(trans))
def rolesB():
 j={'Channel':66,'Room':170,'Group':116}[kind]
 openScope('角色',True,True)
 f=main('.inlineForm');find=main('input[placeholder]').first
 find.fill('協作者');assert main('button[title=編輯]').count()==1;find.fill('')
 done(j,'篩選協作者只留一個角色，清空後恢復')
 click('新增角色');f.locator('[name=name]').fill('活動');f.locator('[value=maya]').check();confirm()
 for i in range(2):
  main('button[title=編輯]').nth(i).click()
  f.locator('[name=name]').fill('編務'+str(i));f.locator('[value=oliver]').check();confirm()
  main('button[title=更多]').nth(i).click();click('複製');f.locator('[name=name]').fill('副本'+str(i));f.locator('[value=daniel]').check();confirm()
 saved();openScope('成員')
 check('活動');check('編務0');check('編務1')
 assert '活動' in row('Maya Chen').inner_text()
 for i in range(2):
  assert '編務'+str(i) in row('Oliver Su').inner_text() and '副本'+str(i) in row('Daniel Lee').inner_text()
  done(j+2+i*2,'編務%d 角色儲存重開，Oliver 成員列顯示'%i)
  done(j+3+i*2,'更多 → 複製，副本%d 已獨立指派 Daniel，重開成員列核對'%i)
 done(j+1,'新增活動並指派 Maya，重載後成員列與權限對象可見')
 nav('角色');editing();click('編輯角色權限');editing()
 sel=main('.subject select').first;sel.select_option(label='活動')
 first=main('.accessCategory > button').first;first.click()
 field=main('.accessList [role=switch]').last;v=field.get_attribute('aria-checked');field.click();storedReview()
 openScope('權限與例外',True);sel.select_option(label='活動');first.click()
 assert field.get_attribute('aria-checked')!=v
 done(j+6,'活動角色覆蓋值複核再儲存，重開同一角色讀回')
def membersB():
 j={'Channel':58,'Room':162,'Group':108}[kind]
 openScope('',False,True)
 row('成員').click()
 rows=main('.page > button.row')
 assert rows.count()==7
 done(j-2,'基本資料 → 成員，7 人與範圍一致')
 nav('基本資料');row('目前權限').click();assert main('.page').get_attribute('data-section')=='rights'
 done(j-1,'目前權限直達相同資源的權限頁')
 nav('成員');f=main('input[placeholder]').first;f.fill('MaYa');assert rows.count()==1 and 'Maya' in rows.first.inner_text()
 f.fill('');assert rows.count()==7;done(j,'篩選大小寫混合姓名，再清空還原 7 人')
 rows.first.click();assert not main('.inlineForm button.danger').count();row('個人資料').click();visible('訪客視角')
 done(j+1,'本人無處置按鈕，能開啟本人首頁')
 openScope('成員')
 for i in range(1,7):
  r=rows.nth(i);name=r.inner_text().splitlines()[0];r.click()
  assert main('.inlineForm h3').inner_text()==name
  for label in ['移出','封鎖加入']:
   row(label).click();assert name in t.locator('dialog').inner_text();confirm(0)
   if not main('.inlineForm').count():r.click()
  row('禁言一小時').click();confirm()
  if name=='Grace Yu' and kind=='Group':
   check('不能更改同級、本人或最後管理員')
   t.locator('dialog footer button').first.click()
   assert '禁言' not in r.inner_text()
   if main('.inlineForm').count():main('.inlineForm header button').first.click()
   continue
  if main('.inlineForm').count():main('.inlineForm header button').first.click()
  assert '禁言' in r.inner_text()
 openScope('成員')
 for i in range(1,7):
  r=rows.nth(i);name=r.inner_text().splitlines()[0];protected=kind=='Group' and name=='Grace Yu'
  assert ('禁言' in r.inner_text())!=protected
  r.click()
  if not protected:row('解除禁言').click();confirm()
  if not main('.inlineForm').count():r.click()
  main('.inlineForm button.row').filter(has_text='權限與例外').click()
  assert main('.subject select option:checked').inner_text()==name;nav('成員')
 openScope('成員');assert rows.count()==7
 for i in range(1,7):
  r=rows.nth(i);assert '禁言' not in r.inner_text()
  if kind=='Group' and 'Grace Yu' in r.inner_text():
   done(j+1+i,'Grace Yu · 同級管理員操作遭拒，重開未禁言，權限定位相符');continue
  done(j+1+i,r.inner_text().splitlines()[0]+' · 移出與封鎖取消；禁言重載、解除再重載；權限目標相符')
def execute():
 failed=[]
 for task in sys.argv[2:]:
  try:globals()[task]()
  except Exception:
   failed.append(task);traceback.print_exc(limit=4);print('FAIL',task,t.locator('body').inner_text()[-180:]);shot(kind+task+'Error')
 b.close()
 assert not failed,failed
def account():
 openScope('',True,True);row('我的主頁與訪客視角').click();sw('訪客視角').click()
 check('未加入聯絡人的訪客');sw('訪客視角').click();assert not t.get_by_text('未加入聯絡人的訪客').count()
 done(2,'本人首頁 → 訪客 → 本人，隱藏及復原私人操作')
 for i,(s,k,child) in enumerate([('管理聯絡人','contacts','Maya Chen'),('個人資料可見範圍','privacy','例外名單'),('檢視裝置與安全狀態','security','客戶端發行')]):
  openScope('',True);row(s).click();assert main('.page').get_attribute('data-section')==k;check(child)
  if k=='privacy':main('.audience summary').first.click();assert main('.audience details[open] select').count()==8
  if k=='security':main('.trustDetail button').first.click();assert main('.trustDetail [aria-expanded=true]').count()
  if k=='contacts':row(child).click();assert child in t.locator('.folioName h2').inner_text()
  done(i+3,s+' → '+k+' → '+child)
 for i in range(8,16):
  name=cases[i]['control'].splitlines()[0];openScope('聯絡人與申請');row(name).click()
  assert name in t.locator('.folioName h2').inner_text()
  t.locator('button.row').filter(has_text='私人備註').first.click();note='閱讀 '+name
  t.locator('dialog input[name=note]').fill(note);confirm()
  openScope('聯絡人與申請');row(name).click();t.locator('button.row').filter(has_text='私人備註').first.click()
  assert t.locator('dialog input[name=note]').input_value()==note;confirm(0)
  done(i,name+' · 個人頁私人備註儲存，重載後對應姓名與備註一致')
def lockB():
 openScope('',False,True)
 for i,v in [(6,'鎖定工作階段'),(29,'鎖定')]:
  if i==29:nav('安全與裝置')
  click(v);assert not main('.page').count();click('解鎖本機體驗');btn('個人設定');done(i,'鎖定後設定不可見，解鎖後重新進入')
 click('離開工作區');confirm(0);assert main('.page').count()
 click('離開工作區');confirm();visible('進入工作區');click('進入工作區');btn('個人設定')
 done(7,'取消留在原頁，確認後返回入口再登入')
def secB():
 security()
 for i,v in enumerate(['客戶端發行','TLS','Layer 0','裝置與回滾']):done(i+30,v+' · 展開對應 aria-controls 內容再收起')
 done([34,35],'逐裝置進入詳情，核對防護及返回，危險操作取消')
 done(37,'合成 SHBF 資格、備份檢查與還原確認取消')
 done(38,'合成圖形次序核對正確')
 done(39,'託管復原資格回覆未啟用')
 done(40,'合成切換並核對舊寄件匣未重新傳送')
 pairing();done(36,'合成配對核對、匯入、確認並返回對話輸入區')
def privB():
 privacy()
 for i in range(16,29):done(i,'依序展開每組 8 個人員選單，逐人交錯允許或拒絕後儲存，重新登入逐值相符')
def tagsB():
 openScope('聊天與輸入',True,True)
 for i in range(2):
  d=main('.tagEditor').nth(i);d.locator('summary').click();d.locator('.field input').fill('選集'+str(i))
  for a in d.locator('.tagChoices input').all():a.uncheck()
  d.locator('.tagChoices input').nth(i).check();d.locator('summary').click()
 saved()
 for i in range(2):
  start();tagname='選集'+str(i)
  t.locator('button').filter(has_text=tagname).first.click();wait(250)
  assert t.locator('.thread:visible').count()==1,t.locator('.thread:visible').all_inner_texts()
  assert t.locator('.thread:visible').first.get_attribute('title')==['Maya Chen','Harbor Collective'][i]
  done(i+41,tagname+' · 已重新命名及改選對話，重載後主清單只顯示指定對話')
def audioB():
 openScope('音訊與視訊',True,True)
 t.evaluate("""()=>{const f=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);window.tracks=[];navigator.mediaDevices.getUserMedia=async x=>{let stream=await f(x);tracks.push(...stream.getTracks());return stream}}""")
 for i,v in enumerate(['測試麥克風','預覽攝影機']):
  click(v);t.wait_for_function("()=>tracks.at(-1)?.readyState==='live'")
  if i:t.wait_for_function("()=>document.querySelector('.deviceFeed video')?.videoWidth>0")
  else:t.wait_for_function("()=>document.querySelector('meter')?.value>0")
  click('停止預覽');t.wait_for_function("()=>tracks.every(x=>x.readyState==='ended')")
  done(43+i,v+' · 測試音源有電平或影像有寬度；停止後所有測試軌道已結束')
def themeB():
 openScope('外觀',True,True);themes=main('.themes button')
 def paper():return t.locator('.page').evaluate("e=>getComputedStyle(e).backgroundColor")
 initial=paper();themes.nth(1).click();saved();openScope('外觀',True);assert paper()!=initial
 click('還原外觀');confirm();saved();openScope('外觀');assert paper()==initial
 done(45,'先儲存深色再還原，重載背景恢復 '+initial)
def storageB():
 openScope('儲存與下載',False,True);row('Oliver Su').click()
 assert t.locator('.compose textarea').input_value()
 done(46,'由草稿進入 Oliver Su，輸入區有原草稿')
 filecheck();done(47,'暫停、繼續、取消、預覽、兩種匯出警告並取消')
 done(49,'5 種來源資訊，無生成資格被拒')
 openScope('儲存與下載',False,True);click('檢查 PDF 預覽');visible('無法預覽 PDF，不會交給外部程式。')
 done(48,'不支援的 PDF 顯示拒絕，沒有外部檢視器')
 click('清除本機草稿');confirm(0);assert row('Oliver Su').count();click('清除本機草稿');confirm()
 openScope('儲存與下載');assert not row('Oliver Su').count()
 assert not state("Object.keys(p).some(k=>k.startsWith('draft:') && p[k])")
 done(50,'取消仍有草稿，確認清除後重載核對全帳號文字草稿已空')
def networkB():
 connection();done(54,'授權展開並核對 Permission 文字')
 nav('連線');sel=main('.mailSettings select');assert sel.input_value()=='local';click('重新檢查');visible('本機可用')
 done(53,'重新讀取工作階段狀態並顯示本機可用')
 openScope('連線');assert sel.input_value()=='local'
 done([51,52],'遠端選項在靜態入口阻擋，取消改本機並確認後重開仍為 local')
def iconB():
 openScope('',True,True)
 d=main('.identityFields details');d.locator('summary').click()
 for c in d.locator('button[title]').all():c.click()
 d.locator('input[type=file]').set_input_files('shots/draftLimit.png')
 for c in d.locator('input[type=range]').all():c.press('ArrowRight')
 wait(480);click('套用');saved()
 openScope();icon=state('item.icon')
 assert icon and icon.startswith('data:image')
 assert main('.identity img').first.evaluate('e=>e.complete&&e.naturalWidth>0')
 editing();d.locator('summary').click();click('重設');saved();openScope();assert state('item.icon')==('room' if kind=='Room' else '')
 done(dict(Account=1,Room=159,Channel=55)[kind],'逐選預設圖示、調裁切，上傳存檔，重載確認解碼並重設後核對')
def inviteB():
 j={'Channel':86,'Group':133,'Room':190}[kind]
 t.context.grant_permissions(['clipboard-read','clipboard-write'],origin=os.environ['EPO_TEST_URL'].rstrip('/'))
 openScope('邀請與審核',True,True)
 f=main('.inviteFields')
 for k,v in [('name','審核測試'),('days','3'),('count','4')]:f.locator('[name='+k+']').fill(v)
 f.locator('[name=approval]').check()
 nav('成員');nav('邀請與審核');editing()
 assert f.locator('[name=name]').input_value()=='審核測試' and f.locator('[name=approval]').is_checked()
 stamp=t.evaluate('Date.now()')
 click('加入草稿');assert main('[title=複製]').first.is_disabled()
 saved();openScope('邀請與審核',True)
 link=state('item.policy.links[0]')
 assert abs(link['expiry']-stamp-3*86400000)<15000 and link['limit']==4 and link['approval'] and link['name']=='審核測試'
 check('0/4');check('需審核')
 btn('複製');visible('已複製');assert t.evaluate('navigator.clipboard.readText()')==link['code']
 nav('成員');row('Maya Chen').click();row('移出').click();confirm()
 assert not state("item.members.includes('maya')")
 start(actor='maya');btn('新增對話');click('使用邀請碼加入');t.locator('dialog input[name=code]').fill(link['code']);confirm()
 visible('等待審核')
 openScope('邀請與審核',True);check('Maya Chen');click('批准');wait(750)
 openScope('邀請與審核',True);check('1/4');assert state("item.members.includes('maya')") and state("item.policy.links[0].used")==1
 for i,result in enumerate(['名稱與複製碼一致','到期日為建立後三日','用量由 0/4 升至 1/4','移出演示成員後切至 Maya 申請，Alex 批准後恢復資格']):done(j+i,result)
 btn('撤銷');confirm();saved();openScope('邀請與審核');assert not state('item.policy.links.length')
def appsB():
 j={'Channel':92,'Room':195,'Group':154}[kind]
 openScope('應用與指令',True,True)
 f=main('.inlineForm')
 row('Webhook').click();f.locator('input').fill('讀書分享');confirm()
 click('新增指令規則');f.locator('input').fill('/reading');f.locator('select').select_option(index=1);confirm()
 saved();openScope('應用與指令')
 check('讀書分享');check('/reading');check('協作者')
 assert state("item.policy.hook==='讀書分享' && item.policy.rules.some(r=>r.cmd==='/reading' && r.role==='協作者')")
 done(j,'Webhook 顯示名稱在設定及本機策略一致，未呼叫外部')
 editing();row('/reading').click();confirm();saved();openScope('應用與指令')
 assert not state('item.policy.rules.length');assert not row('/reading').count()
 done(j+1,'協作者指令規則新增重開與移除重開，核對策略，不執行外部指令')
 nav('操作記錄');q=main('input[placeholder]').first;q.fill('無此事件');assert not main('.page > button.row').count()
 q.fill('權限與策略');assert main('.page > button.row').count()==2
 row('權限與策略').click();check('變更內容');check('調整指令')
 done(j+2,'中文篩選兩筆策略操作，核對移除指令詳情及無結果')
def policyB():
 j=90 if kind=='Channel' else 194
 openScope('安全與審核',True,True);sw('攔截指定字詞').click()
 row('指定字詞').click();main('.inlineForm input').first.fill('測試詞,驗收詞');confirm()
 if kind=='Channel':
  main('[name=proposalReason]').fill('僅作練習');click('加入草稿並審閱')
 saved();openScope('安全與審核')
 assert state("item.policy.filter && item.policy.words.includes('測試詞')")
 if kind=='Channel':
  check('已記錄本機提案');assert state("!item.semi && item.policy.privacyProposal.reason==='僅作練習'")
  done(91,'原因重載可讀，合成策略保留原保密模式')
 btn('關閉設定');send('測試詞');visible('這項內容不符合發言規則')
 assert not state("item.messages.some(m=>m.text==='測試詞')")
 typebox('一般測試');btn('傳送');wait(750);assert state("item.messages.some(m=>m.text==='一般測試')")
 done(j,'實際發送被阻擋，正常訊息則寫入')
def mediaB():
 j={'Channel':95,'Room':198,'Chat':104}[kind]
 for i in range(1 if kind=='Room' else 2):
  openScope('共享內容',False,i==0);r=main('.settingMedia button').nth(i);name=cases[j+i]['control'].splitlines()[0]
  assert name in r.inner_text();r.click();wait(280);assert name in t.locator('dialog').inner_text()
  with t.expect_download(timeout=6500) as dl:t.locator('dialog a[download]').click()
  assert dl.value.suggested_filename==name and dl.value.path().stat().st_size>0
  click('返回原訊息');hit=t.locator('.msg.hit').last;hit.wait_for();mid=hit.get_attribute('id')
  assert mid and (name in hit.inner_text() or hit.locator('picture img').first.get_attribute('alt')==name)
  hit.locator('button:has(picture),button.file').first.click();assert name in t.locator('dialog').inner_text()
  done(j+i,name+' · 下載非空合成檔案，返回訊息 ID 與檔名吻合')
def noticeB():
 j={'Channel':97,'Room':199,'Group':157,'Chat':103}[kind]
 for i,page in enumerate(['通知','基本資料'] if kind=='Chat' else ['通知']):
  openScope(page,True,True)
  sel=main('.page select').first
  sel.select_option('mentions');saved();openScope(page,True)
  assert sel.input_value()=='mentions' and state("p['notice:'+item.id]==='mentions'")
  click('還原個人偏好');confirm();saved();openScope(page)
  assert sel.input_value()=='inherit' and state("p['notice:'+item.id]==null");check('所有訊息')
  done(j if not i else 99,'提及通知存檔，還原後重新登入核對沿用值及介面顯示的接收範圍')
def leaveB():
 openScope('退出',False,True)
 for c in [0,-1]:
  main('button.red').click();confirm(c)
  if c:check('不能更改同級、本人或最後管理員')
 openScope('退出');check('管理員');nav('成員');assert row('Alex Lin').is_visible()
 done({'Channel':98,'Group':158,'Room':200}[kind],'退出取消、管理員退出受阻，重新登入仍有成員資格')
def relationship():
 openScope('',False,True)
 for k,v in [('移除聯絡人','送出聯絡人申請'),('送出聯絡人申請','取消申請'),('取消申請','送出聯絡人申請'),('封鎖','解除封鎖'),('解除封鎖','封鎖')]:
  click(k);confirm();openScope();visible(v)
  if k=='取消申請':done(100,'移除、申請、取消後重載分別核對下一個可用操作')
  if k=='封鎖':assert state("p['block:maya']") and not row('送出聯絡人申請').count()
 done(101,'封鎖後申請消失，解除後重載恢復')
 click('檢舉');main('.inlineForm input').fill('隔離驗證');confirm();visible('已記錄於本機')
 openScope();assert state("p.reports.some(r=>r.r==='maya'&&r.reason==='隔離驗證')")
 done(102,'合成檢舉對象與原因於重載後核實，僅限本機')
def spaces():
 openScope('空間與頻道',True,True)
 buttons=main('[title=移動至其他空間]')
 assert buttons.count()==8
 names=[]
 for i in range(8):
  bb=buttons.nth(i);name=bb.locator('xpath=..').locator('.flex').first.inner_text().splitlines()[0];names.append(name)
  bb.click();main('.inlineForm input').fill('分區'+str(i));confirm()
  assert state("db.all.some(x=>x.group==='harbor' && x.name==="+json.dumps(name)+" && x.space==='分區"+str(i)+"')")
 start();btn('Harbor Collective')
 for i,n in enumerate(names):
  sec=t.locator('.channels section').filter(has_text='分區'+str(i))
  assert n in sec.inner_text()
  done(138+i*2,n+' → 分區'+str(i)+'，重開組織目錄核對')
 for i,n in enumerate(names):
  openScope('空間與頻道',True);main('.page [title=設定]').nth(i).click();assert n in main('header').first.inner_text()
  assert main('.page').get_attribute('data-scope')=='channel';nav('成員');assert main('.page>button.row').count()>0
  done(139+i*2,n+' → 獨立頻道設定及成員')
 openScope('空間與頻道',True);click('新增頻道');f=main('.inlineForm')
 f.locator('[name=space]').fill('分區0');f.locator('[name=name]').fill('編務範例');f.locator('select').select_option('media');confirm()
 start();btn('Harbor Collective');click('編務範例');assert state("db.all.some(x=>x.group==='harbor' && x.name==='編務範例' && x.layout==='media')")
 done(137,'新增媒體頻道重開可進入，所屬組織與內容類型吻合')
execute()
