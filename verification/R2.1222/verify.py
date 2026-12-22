exec(open('review.py').read().split('\nstart()')[0])
import json,sys,subprocess,tempfile,re
from pathlib import Path
def wait(ms=480):t.wait_for_timeout(ms)
def privacy(value=None):
 btn('個人設定');click('隱私與例外')
 sw=t.get_by_role("switch",name="分享已讀狀態")
 assert sw.is_disabled()
 v=sw.get_attribute('aria-checked')=='true'
 if value is not None and v!=value:
  click('編輯');sw.click()
  assert sw.get_attribute('aria-checked')==str(value).lower()
  t.locator('.sheetBar .primary').click()
  t.locator('.sheetBar[data-edit=false]').wait_for()
  assert sw.get_attribute('aria-checked')==str(value).lower()
 btn('關閉設定');wait(150)
 return v
def send(msg):
 t.locator('.compose textarea').fill(msg);btn('傳送');t.get_by_text(msg,exact=True).last.wait_for()
def new(actor,link=None):
 global t
 t=b.new_page() if link else ctx.new_page()
 t.set_default_timeout(8500)
 t.on('pageerror',lambda e:errs.append(str(e)))
 if link:
  t.goto(link)
  click('進入工作區')
  btn('個人設定');click('連線')
  t.get_by_label("選擇連線").select_option('remote')
  click('檢查並重連');click('確認重連')
  txt('已連接同源隔離服務').wait_for()
  btn('關閉設定')
 else:start(actor=actor)
 if actor=='maya':btn('Alex Lin')
 return t
def target(tab):
 global t
 t=tab;t.bring_to_front();wait(100)
def matrix(links={}):
 global t,ctx
 ctx=b.new_context(viewport={'width':1366,'height':768})
 a=new('alex',links.get('alex'));m=new('maya',links.get('maya'))
 remote=bool(links)
 for i,(aa,mm) in enumerate([(False,False),(True,False),(False,True),(True,True)]):
  target(m);old=privacy(mm)
  if i==0:assert old==False
  btn('週末走讀')
  target(a);old=privacy(aa)
  if i==0:assert old==False
  wait(680);msg='投影試片 · '+str(i)
  send(msg);wait(1100)
  target(m)
  badge=t.locator('.thread[title="Alex Lin"] strong')
  badge.wait_for()
  print('incoming',i,badge.inner_text())
  btn('Alex Lin');wait(850)
  t.get_by_text(msg,exact=True).last.wait_for()
  assert not badge.count()
  if remote:
   row=t.locator('.letter').filter(has_text=msg)
   if aa and mm:
    row.get_by_role('button',name='向對方確認已讀').click()
    row.locator('summary').filter(has_text='已送出閱讀回執').wait_for()
   else:assert not row.get_by_role('button').count()
  target(a);wait(900)
  mark=t.locator('.letter[data-state=read]') if remote else t.locator('.readMark')
  assert mark.count()==int(aa and mm),(i,mark.count(),t.locator('.flow').inner_text()[-210:])
  print('PASS',('mail' if remote else 'static'),aa,mm,'visible',mark.count())
 if remote:mark.locator('summary').click()
 shot('LabRead' if remote else 'MutualRead')
 target(m);privacy(False);wait(850);target(a);wait(900)
 assert mark.count()==0
 if remote:assert '已讀 · 對方主動確認' not in t.locator('.flow').inner_text()
 print('PASS revoked, bubble and timeline')
 a.close();m.close()
errs=[]
if 'lab' in sys.argv:
 with tempfile.TemporaryDirectory() as d:
  proc=subprocess.Popen(['node','scripts/lab.mjs'],cwd='updated',env={**os.environ,'EPO_LAB_DIR':d+'/db','EPO_LAB_WITNESS':d+'/w','PORT':'4583'},stdout=subprocess.PIPE,text=True)
  try:matrix(dict(proc.stdout.readline().strip().split() for i in range(3)))
  finally:proc.terminate();proc.wait()
else:matrix()
assert not errs,errs
b.close()
