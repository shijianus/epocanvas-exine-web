exec(open('deep.py').read().split('for fn in [security')[0])
import base64
t.set_default_timeout(20000)
def pictures():
 start()
 payload=base64.b64encode(Path('shots/01-Chat.png').read_bytes()).decode()
 def messages():return t.locator(".flow .msg").evaluate_all("a=>a.map(m=>m.id)")
 old=messages()
 for event in ['paste','drop']:
  t.locator('textarea' if event=='paste' else 'main').evaluate("""(el,[event,src])=>{
    let d=new DataTransfer(), bytes=Uint8Array.from(atob(src),c=>c.charCodeAt(0));
    d.items.add(new File([bytes],event+'.png',{type:'image/png'}))
    el.dispatchEvent(event==='paste'?new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}):new DragEvent('drop',{dataTransfer:d,bubbles:true,cancelable:true}))
  }""",[event,payload])
  wait(500)
  assert t.locator('.fileTray img').last.evaluate('e=>e.complete&&e.naturalWidth===1440')
  assert messages()==old
  print(event,'PNG staged')
 shot('R-Pictures'); btn('取消全部'); wait(160)
 assert messages()==old and not t.locator('.fileTray').count()
 t.locator('.composer input[type=file]').set_input_files('shots/01-Chat.png')
 wait(420);assert messages()==old
 btn('傳送');wait(1200)
 assert len(set(messages())-set(old))==1 and t.locator('.msg').last.locator('.picture img').count()==1
 print('empty caption accepted only after click')
def thumb():
 start();find('我')
 el=t.locator('.results');handle=t.locator('.trackArea .os-scrollbar-vertical .os-scrollbar-handle').first
 def thick():
  wait(360); w=handle.bounding_box()['width'];print('width',w);return w>=7
 el.hover();assert not thick()
 t.locator('.dayRail button').first.hover();assert not thick()
 handle.hover();assert thick()
 t.mouse.down();t.mouse.move(243,550,steps=8);assert thick()
 t.mouse.up();assert not thick()
 assert el.evaluate('e=>e.scrollTop')>0
def folded():
 for w in (320,390,430):
  t.set_viewport_size(dict(width=w,height=700));start();btn('Maya Chen');wait(250)
  box=t.locator('.compose textarea')
  assert box.evaluate("e=>e.clientHeight>=40 && e.clientHeight>=e.scrollHeight")
  typebox('預覽換行字串'*18);wait(160)
  assert 70<=box.bounding_box()['height']<=150
  btn('返回');btn('Maya Chen');wait(210)
  assert box.input_value()=='預覽換行字串'*18
  assert 70<=box.bounding_box()['height']<=150
  typebox('');wait(320)
  shot('R-Compose'+str(w));print('resize',w,box.bounding_box())
for f in [pictures,thumb,folded]:
 t.set_viewport_size(dict(width=1440,height=900));clean();run(f.__name__,f)
print('ERRORS',errors,failures)
assert not failures and not errors
