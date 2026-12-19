exec(open('deep.py').read().split('for fn in [security')[0])
t.set_default_timeout(20000)
def drop(*names):
 t.locator('main').evaluate("""(el,names)=>{let d=new DataTransfer;names.forEach(n=>d.items.add(new File(['可預覽文字'],n,{type:'text/plain'})));el.dispatchEvent(new DragEvent('drop',{dataTransfer:d,bubbles:true}))}""",list(names));wait(240)
def tray():
 start();drop('a.txt','b.txt');click('a.txt');check('可預覽文字');shot('R-Preview');btn('關閉')
 btn('移除');btn('移除');assert not t.locator('.fileTray').count();drop('d.txt');btn('傳送');wait(650);assert t.locator('.bubble').filter(has_text='d.txt').count()==1
 drop('很長的檔案名稱'*10+'.txt','b.txt');typebox('一起看看');shot('R-Tray');btn('傳送');wait(650);assert t.locator('.bubble').filter(has_text='一起看看').count()==1
def scope():
 start();t.locator('.scope').click();shot('R-Filter');assert 164<=t.locator('.popup').bounding_box()['width']<=268;click('Room');wait(320);check('週末走讀');assert t.locator('.normal .thread').count()==1 and not t.locator('.results').count();t.locator('.scope').click();click('全部')
 find('我');e=t.locator('.fine');e.hover();t.mouse.wheel(0,310);wait(230);assert e.evaluate('e=>e.scrollLeft')>0
 t.locator('.dayRail button').last.click();wait(240);shot('R-Date');assert t.locator('.results').evaluate('e=>e.scrollTop')>0
 t.locator('.results .row:visible').last.click();wait(250);assert t.locator('.hit').count();btn('返回');wait(320);assert t.locator('.results').evaluate('e=>e.scrollTop')>0
def selection():
 start();m=t.locator('.msg');m.last.locator('.bubble').click(button='right');shot('R-Context');click('多選');m.nth(2).locator('.bubble').click();shot('R-Select');btn('檢視選取項目');assert t.locator('dialog .audit').count()==2;btn('關閉');btn('刪除選取項目');click('取消');btn('取消選取')
 m.last.dispatch_event('pointerdown',{'pointerType':'touch','pointerId':1});wait(610);assert t.locator('.selectbar').count();t.keyboard.press('Escape');assert not t.locator('.selectbar').count()
def emojis():
 start();typebox('A');btn('表情');assert not dialog().count();shot('R-Emoji');t.locator('.palette input').fill('wave');t.locator('.emGrid button').first.click();wait(200);assert len(t.input_value('textarea'))>1;btn('傳送');wait(500)
 m=t.locator('.bubble').last;m.click(button='right');t.locator('.reactions button').nth(1).click();wait();assert '👍' in m.inner_text()
def scrolls():
 start();el=t.locator('.normal');bar=t.locator('.columns .os-scrollbar-vertical').first
 t.mouse.move(900,75);wait(400)
 def info():return bar.evaluate('a=>[getComputedStyle(a).opacity,a.firstElementChild.firstElementChild.getBoundingClientRect().width]')
 print('bar',info());el.hover();wait(350);assert info()[1]<5 and info()[0]=='1';bar.locator('.os-scrollbar-handle').hover();wait(300);assert info()[1]>=7;shot('R-Bar')
 t.mouse.move(1200,300);wait(400);print(info());assert info()[1]<5 and info()[0]=='1';wait(5100);print(info());assert info()[0]=='0'
def prefs():
 start();a=t.locator('[title="Harbor Collective"] .avatar').first;b=a.bounding_box();a.click();wait(360);c=a.bounding_box();print('aligned',b,c);assert all(abs(b[k]-c[k])<1.1 for k in b)
 settings();click('外觀');t.select_option('[aria-label="捲軸顯示"]','always');t.select_option('[aria-label="對話頭像"]','reserve');wait(240);leave();btn('Maya Chen');assert t.locator('.flow .spacer').count()>0;assert t.locator('.flow .sender').count()==0
 settings();click('外觀');t.select_option('[aria-label="對話頭像"]','none');wait(240);leave();assert not t.locator('.flow .spacer').count()
def menus():
 start();box=t.locator('textarea');typebox('river');box.select_text();box.click(button='right');check('全選');click('全選');settings();click('聊天與輸入');click('管理標籤');dialog().locator('h3').click(button='right');assert t.locator('dialog .popup').count();t.keyboard.press('Escape');wait();assert dialog().count();btn('關閉')
for f in [tray,scope,selection,emojis,scrolls,prefs,menus]:
 clean();run(f.__name__,f)
print('ERRORS',errors,failures)
assert not failures and not errors
