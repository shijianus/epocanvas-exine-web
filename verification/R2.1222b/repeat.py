exec(open('check.py').read().split('for fn in [search')[0])
import json,sys,re,hashlib
scope=sys.argv[1]
t.set_default_timeout(12000)
os.makedirs('rerun',exist_ok=True)
errors=[]
t.on('pageerror',lambda e:errors.append(str(e)))
out=open('rerun/'+scope+(sys.argv[2] if len(sys.argv)>2 else "")+".jsonl",'w')
def log(**kw):print(json.dumps(dict(scope=scope,**kw),ensure_ascii=False),file=out,flush=True)
def reset(i):
 t.goto(os.environ['EPO_TEST_URL']);t.evaluate('localStorage.clear();sessionStorage.clear()')
 click('進入工作區')
 if scope=='Account':settings()
 elif scope=='Group':
  btn('Harbor Collective');btn('組織選單');t.get_by_role('menuitem',name='組織設定').click()
 else:
  if scope=='Room':btn('週末走讀')
  if scope=='Channel':btn('Harbor Collective');click('design')
  btn('更多');click('設定')
 nav=t.locator('aside.settings .row')
 nav.nth(i).click()
 edit=t.locator('.sheetBar').get_by_role('button',name='編輯',exact=True)
 if edit.count():
  assert not t.locator('fieldset.sheetFields :is(input,select,button):enabled').count()
  edit.click()
  assert t.locator('.sheetBar[data-edit=true]').count()
 return nav.all_inner_texts()
controls=t.locator('main.preferences > section :is(button,select,input,textarea,summary,a[href]):visible')
desc="""e=>[e.tagName,e.type||'',e.getAttribute('aria-label')||e.title||e.innerText||e.name||e.closest('label')?.innerText||e.parentNode.innerText.slice(0,72),e.matches(':disabled'),e.closest('.sheetBar')!==null]"""
def snapshot():
 return t.evaluate("""()=>[document.body.innerText,Array.from(document.querySelectorAll('main :is(button,input,select,textarea,summary),dialog')).map(e=>[e.value,e.checked,e.className,e.getAttribute('aria-checked'),e.getAttribute('aria-pressed'),e.disabled,e.open,e.parentElement.open])]""")
def exercise(c,tag,kind):
 if tag=='SELECT':
  options=c.evaluate('e=>Array.from(e.options).filter(o=>!o.disabled&&o.value!==e.value).map(o=>o.value)')
  if not options:return 'single'
  c.select_option(options[0]);assert c.input_value()==options[0];return 'select'
 if kind in ['text','search','number','textarea','url','email','tel']:
  c.click();c.fill('31' if kind=='number' else '河岸');return 'fill'
 if kind=='range':c.click();c.press('ArrowLeft');return 'range'
 if kind=='file':
  c.set_input_files('shots/draftLimit.png');return 'file'
 c.click();return 'click'
pages=reset(0)
for i,title in enumerate(pages):
 if len(sys.argv)>2 and i%3!=int(sys.argv[2]):continue
 reset(i);base=controls.evaluate_all('els=>els.map('+desc+')')
 t.screenshot(path='rerun/'+scope+"-"+str(i)+'.png')
 log(page=title,inventory=len(base),edit=t.locator('.sheetBar').count(),disabled=[d[2][:40] for d in base if d[3]],toolbar=[d[2] for d in base if d[4]])
 for j,d in enumerate(base):
  tag,kind,name,disabled,bar=d
  if disabled or bar:continue
  err=len(errors)
  try:
   reset(i);c=controls.nth(j);assert c.evaluate(desc)==d
   read='e=>e.matches(\'select,input,textarea\')?e.value:e.getAttribute("aria-checked")??e.getAttribute("aria-pressed")'
   initial=c.evaluate(read)
   pre=snapshot();op=exercise(c,tag,kind);wait(150);post=snapshot()
   after=c.evaluate(read) if c.count() else None
   checked=None
   result='changed' if pre!=post else 'inspect'
   save=t.locator('.sheetBar .primary:enabled')
   if save.count() and not t.locator('dialog').count():
    save.click();wait(520)
    result+=' / '+('review' if t.locator('dialog,.inline').count() else 'locked' if t.locator('.sheetBar[data-edit=false]').count() else 'verify')
   detail=t.locator('.sheetBar').first.inner_text() if t.locator('.sheetBar').count() else ''
   if result=='changed / locked':
    t.locator('.sheetBar .action').click()
    if after is not None and initial!=after:
     checked=controls.nth(j).evaluate(read)
     assert checked==after,(initial,after,checked)
    detail+=' → '+t.locator('.sheetBar').first.inner_text()
    t.locator('.sheetBar').get_by_role('button',name=re.compile('^(取消|Cancel)$')).click()
   elif 'verify' in result and t.get_by_text('確認儲存',exact=True).count():
    t.get_by_text('確認儲存',exact=True).click();wait(650);assert t.locator('.sheetBar[data-edit=false]').count();result='review → locked'
   elif save.count() and 'verify' in result: detail+=t.locator('body').inner_text()[-80:]
   log(page=title,index=j,initial=initial,after=after,readback=checked,detail=detail,control=name[:90],op=op,result=result,observed=' '.join(x for x in post[0].splitlines() if x not in pre[0].splitlines())[:105],errors=errors[err:])
  except Exception as e:log(page=title,index=j,control=name[:85],failure=str(e)[:170])
b.close()
