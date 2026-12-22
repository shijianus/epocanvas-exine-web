exec(open('deep.py').read().split('\ncleanStart()')[0])
import sys,traceback,os,json
t.set_default_timeout(7500)
kind=sys.argv[1]
def main(q):return t.locator('main.preferences '+q)
def enterScope(scope):
 cleanStart()
 if scope=='Group':
  btn('Harbor Collective');btn('組織選單');t.get_by_role('menuitem',name='組織設定').click()
 elif scope=='Account':settings()
 else:
  if scope=='Room':btn('週末走讀')
  if scope=='Channel':btn('Harbor Collective');click('design')
  btn('更多');click('設定')
def stored():
 main('.sheetBar .primary').click();main('.sheetBar[data-edit=false]').wait_for()
def goEdit(page):click(page);editing()
def security():
 enterScope('Account');click('安全與裝置')
 for a in main('.trustDetail button').all():
  a.click();assert a.get_attribute('aria-expanded')=='true'
  assert t.locator('#'+a.get_attribute('aria-controls')).is_visible()
  a.click();assert a.get_attribute('aria-expanded')=='false'
 print('PASS four disclosures')
 for a in main('button.row:not([aria-expanded])').all()[:2]:
  a.click();check('安全總覽')
  for c in main('button.row.danger').all():c.click();t.locator('dialog button[type=button]').last.click()
  click('安全總覽')
 print('PASS devices')
 click('備份與還原');click('檢查備份資格 · SHBF');main('button.row').filter(has_text='檢查隔離備份').click();click('準備還原');click('還原並鎖定');t.locator('dialog button[type=button]').last.click();click('安全總覽')
 print('PASS backup and cancelled restore')
 click('復原密鑰');click('檢視復原練習');click('開始核對')
 for val in '✳◆◉▲▣':click(val)
 check('順序正確');click('安全總覽');click('託管復原');click('檢查帳號資格');check('未啟用');click('安全總覽')
 print('PASS synthetic practice and managed eligibility')
 click('從舊版遷移');click('檢查來源');click('準備新裝置');click('確認切換');t.locator('dialog footer button').last.click();main('button.row').filter(has_text='核對原寄件匣').click();check('未重新傳送')
 print('PASS synthetic migration')
def pairing():
 enterScope('Account');click('安全與裝置')
 click('配對裝置')
 for label in ['開始配對','核對並繼續','匯入合成裝置資料','確認配對']:t.locator('button.row').filter(has_text=label).first.click()
 t.locator('.compose textarea').wait_for();assert not txt('離開本機配對').count()
 print('PASS pairing')
def sub():
 enterScope(kind)
 goEdit('角色')
 for typ in ('新增角色','編輯','複製'):
  if typ=='新增角色':click(typ)
  elif typ=='編輯':btn('編輯')
  else:btn('更多');click('複製')
  f=main('.inlineForm')
  f.locator('[name=name]').fill('校稿'+typ)
  for member in f.locator('[name=member]').all():member.click()
  f.locator('footer button').last.click();check('校稿'+typ)
 stored();click('成員');click('角色');check('校稿複製')
 print('PASS roles add, edit, copy, all member choices, save and reopen')
 editing();btn('更多');click('刪除');t.locator('dialog footer button').last.click();click('捨棄草稿');check('校稿編輯')
 print('PASS remove role then discard')
 goEdit('應用與指令');main('button.row').filter(has_text='Webhook').click()
 f=main('.inlineForm')
 f.locator('input').fill('工作區');f.locator('footer button').last.click()
 click('新增指令規則');f.locator('input').fill('/example');f.locator('select').select_option(index=1);f.locator('footer button').last.click()
 stored();click('操作記錄');click('應用與指令');check('工作區');check('/example')
 editing();main('button.row').filter(has_text='/example').click();t.locator('dialog footer button,.inlineForm footer button').last.click()
 stored();assert not txt('/example').count()
 print('PASS webhook, add and remove command')
 if kind=='Group':
  goEdit('空間與頻道');btn('移動至其他空間');f.locator('input').fill('河畔');f.locator('footer button').last.click()
  if main('.sheetBar .primary:enabled').count():stored();editing()
  click('新增頻道');f.locator('[name=space]').fill('河畔');f.locator('[name=name]').fill('夜讀');f.locator('[name=layout]').select_option('media');f.locator('footer button').last.click();wait(650);check('夜讀')
  print('PASS move and create')
 else:
  goEdit('安全與審核');main('button.row').filter(has_text='指定字詞').click();f.locator('input,textarea').first.fill('甲乙');f.locator('footer button').last.click();stored()
  print('PASS blocked words')
def rights():
 enterScope(kind);goEdit('權限與例外')
 count=0
 for i,c in enumerate(main('.accessCategory > button').all()):
  c.click()
  ls=main('.accessList [role=switch]')
  assert ls.count()
  for z in ls.all():
   v=z.get_attribute('aria-checked');z.click();assert z.get_attribute('aria-checked')!=v;count+=1
  for which,v in [('全部禁止','false'),('全部允許','true')]:
   click(which);wait(240);assert ls.count() and not main('.accessList [role=switch]:not([aria-checked='+v+'])').count()
  c.click()
  print('PASS category',i,count)
 full();entry=main('input[placeholder]').last;entry.fill('照片' if kind!='Group' else '管理');assert main('.accessRule').count()
 entry.fill('');sel=main('.subject select').first
 for opt in sel.locator('option').evaluate_all('es=>es.map(x=>x.value)'):
  sel.select_option(opt);assert sel.input_value()==opt
  expiry=t.get_by_label('例外期限',exact=True)
  if expiry.count():expiry.select_option('24');assert expiry.input_value()=='24'
 print('PASS full, filters, subjects, expiry')
 main('footer.save button').first.click()
def privacy():
 enterScope('Account');goEdit('隱私與例外')
 rows=main('.audience')
 for i,d in enumerate(rows.all()):
  p=d.locator('.row select').first;x=p.bounding_box()['x']
  d.locator('summary').click()
  ls=d.locator('details select')
  assert abs(x-p.bounding_box()['x'])<1
  for j,q in enumerate(ls.all()):
   q.select_option('yes' if j%2 else 'no');assert q.input_value()==('yes' if j%2 else 'no')
   assert abs(q.bounding_box()['x']-x)<1,(x,q.bounding_box())
  d.locator('summary').click()
  print('PASS exceptions',i,ls.count())
 stored();start();settings();click('隱私與例外')
 assert all(q.input_value()==('yes' if j%2 else 'no') for d in rows.all() for j,q in enumerate(d.locator('details select').all()))
 print('PASS reopened all exceptions')
def tag():
 enterScope('Account');goEdit('聊天與輸入')
 click('新增標籤');f=main('.tagEditor').last;f.locator('input').first.fill('工作')
 main('.sheetBar .primary').click();assert main('[role=alert]').count()
 f.locator('input').first.fill('週誌')
 f.get_by_role('switch').click()
 for a in f.locator('[type=checkbox]').all():a.click();assert a.is_checked()
 stored();start();settings();click('聊天與輸入');check('週誌')
 editing();f.locator('summary').click();f.get_by_text('上移').click();stored()
 editing();row=t.locator('.tagEditor').filter(has_text='週誌')
 if not row.get_attribute('open') and not row.locator('.danger').is_visible():row.locator('summary').click()
 row.locator('button.danger').click();stored();assert not txt('週誌').count()
 print('PASS tags duplicate, add, members, reorder, remove and save')
 goEdit('音訊與視訊')
 t.evaluate("""()=>{const f=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);window.tracks=[];navigator.mediaDevices.getUserMedia=async a=>{let stream=await f(a);tracks.push(...stream.getTracks());return stream}}""")
 for i in range(3):
  click(['測試麥克風','預覽攝影機','測試麥克風'][i]);txt('停止預覽').wait_for()
  if i==0:click('停止預覽')
  elif i==1:main('.sheetBar button').first.click();editing()
  else:click('連線')
  wait(300); assert t.evaluate('tracks.length && tracks.every(x=>x.readyState==="ended")')
 print('PASS browser test tracks stopped on stop, cancel and exit')
def members():
 enterScope(kind);click('成員')
 rows=main('.page > button.row')
 assert rows.count()>=7,rows.count()
 for i in range(rows.count()):
  r=rows.nth(i);name=r.inner_text().splitlines()[0];r.click();assert main('.inlineForm h3').inner_text()==name
  if i>0:
   for c in main('.inlineForm button.danger').all():
    c.click();assert name in t.locator('dialog').inner_text()
    t.locator('dialog footer button').first.click()
    if not main('.inlineForm').count():r.click()
  main('.inlineForm header button').first.click();wait(115)
 print('PASS member actions for',rows.count())
 for i in range(1,rows.count()):
  r=rows.nth(i);name=r.inner_text().splitlines()[0];r.click()
  main('.inlineForm button.row').filter(has_text='權限與例外').click()
  selected=main('.subject select option:checked').inner_text()
  assert name==selected,(name,selected)
  click('成員')
 print('PASS member scope routing')
def fullrules():
 enterScope(kind);goEdit('權限與例外')
 main('.accessCategory > button').nth(2 if kind=='Channel' else 0).click()
 click('全部禁止');storedReview()
 click('成員');goEdit('權限與例外');main('.accessCategory > button').nth(2 if kind=='Channel' else 0).click()
 assert main('.accessList [aria-checked=true]').count()==0
 click('全部允許');storedReview();click('成員');goEdit('權限與例外');main('.accessCategory > button').nth(2 if kind=='Channel' else 0).click()
 assert main('.accessList [aria-checked=false]').count()==0
 print('PASS both batch actions persisted')
 full();rows=main('.accessRule')
 for row in rows.all():
  sw=row.locator('[role=switch]');v=sw.get_attribute('aria-checked');sw.click();assert v!=sw.get_attribute('aria-checked')
  restore=row.locator('.ruleDefault');restore.click();assert restore.is_disabled()
 print('PASS override plus clear for',rows.count(),'individual rules')
def storedReview():
 main('.sheetBar .primary').click();click('確認儲存');wait(700);main('.sheetBar[data-edit=false]').wait_for()

def revokeView():
 enterScope('Channel');goEdit('權限與例外')
 main('.accessCategory > button').first.click();click('全部禁止')
 main('.sheetBar .primary').click()
 assert '包括你自己' in main('.inlineForm').inner_text()
 click('確認儲存');wait(800)
 assert not t.locator('.preferences').count()
 assert not t.locator('.channel').filter(has_text='design').count()
 start();btn('Harbor Collective');assert not t.locator('.channel').filter(has_text='design').count()
 print('PASS loss of channel view clears editor and persists after reload')

errors=[]
for case in sys.argv[2:]:
 try:globals()[case]()
 except Exception:
  errors.append(case);traceback.print_exc(limit=3);print(t.locator('main').first.inner_text()[-210:] if t.locator('main').count() else 'exit');shot(kind+case+'Fail')
b.close();assert not errors,errors
