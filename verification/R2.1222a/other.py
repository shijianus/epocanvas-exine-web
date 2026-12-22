exec(open('branches.py').read().split('errors=[]')[0])
t.set_default_timeout(12000)
def avatar():
 enterScope(kind);editing()
 if kind=='Group':
  assert not main('.identityFields details').count()
  for n in ['name','bio']:main('.identityFields input[name='+n+']').fill('測試 '+n)
  stored();editing()
  for n in ['name','bio']:assert main('.identityFields input[name='+n+']').input_value()=='測試 '+n
  print('PASS group icon unavailable under canIcon, name and bio saved and reopened');return
 d=main('.identityFields details');d.locator('summary').click()
 for c in d.locator('button[title]').all():c.click()
 f=d.locator('input[type=file]')
 f.set_input_files('shots/draftLimit.png')
 for slider in [0,1]:
  j=d.locator('input[type=range]').nth(slider);j.press('ArrowRight')
 wait(350);click('套用');stored()
 editing();
 if not d.locator('button[title]').first.is_visible():d.locator('summary').click()
 click('重設');stored();print('PASS icons, image, crop, reset')
def filecheck():
 enterScope('Account');click('儲存與下載')
 click('來源詳情')
 case=main('.transfer select')
 vs=case.locator('option').evaluate_all('es=>es.map(x=>x.value)')
 for v in vs:case.select_option(v);assert case.input_value()==v
 click('檢查來源生成資格');wait();check('PV_GENERATION_UNQUALIFIED')
 print('PASS',len(vs),'source variants and denial')
 click('下載範例');click('暫停下載');click('繼續下載');click('取消下載')
 click('下載範例');click('開啟預覽');click('匯出明文');click('取消匯出');click('匯出舊版範例')
 main('.transferActions .red').click();check('PV-012');click('取消匯出');click('關閉預覽')
 print('PASS pause, resume, cancel, preview, both export warnings, cancel')
def connection():
 enterScope('Account');click('連線');sel=main('.mailSettings select')
 sel.select_option('remote');click('檢查並重連');assert txt('確認重連').is_disabled();click('取消');sel.select_option('local');click('檢查並重連');click('確認重連');wait()
 click('關於');main('.attribution summary').click();check('Permission');print('PASS reconnect gate, cancel and confirm local, license')
def chat():
 enterScope('Chat')
 for v in ('移除聯絡人','送出聯絡人申請','取消申請','封鎖','解除封鎖'):
  click(v);main('.inlineForm footer button').last.click();wait(300)
 click('檢舉');main('.inlineForm input').fill('合成示例');main('.inlineForm footer button').last.click();txt('已記錄於本機').wait_for(timeout=5000)
 print('PASS relationship, requests, block, synthetic report')
def links():
 t.context.grant_permissions(['clipboard-read','clipboard-write'],origin=os.environ['EPO_TEST_URL'].rstrip('/'))
 enterScope(kind);goEdit('邀請與審核')
 f=main('.inviteFields');f.locator('[name=name]').fill('週末');click('加入草稿');stored()
 editing();btn('複製');wait(250);check('已複製')
 btn('撤銷');t.locator('dialog footer button,.inlineForm footer button').last.click();stored()
 assert not main('button[title=撤銷]').count()
 print('PASS copy and revoke saved invitation')
 goEdit('通知');main('select').first.select_option('mentions');stored();editing();click('還原個人偏好');main('.inlineForm footer button').last.click();stored()
 assert main('select').first.input_value()=='inherit'
 print('PASS restore inherited delivery')
errors=[]
for test in sys.argv[2:]:
 try:globals()[test]()
 except Exception:
  errors.append(test);traceback.print_exc(limit=3);print(t.locator('body').inner_text()[-210:]);shot(kind+test+'Fail')
b.close();assert not errors,errors
