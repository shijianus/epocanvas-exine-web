from playwright.sync_api import sync_playwright
import os
os.makedirs('shots', exist_ok=True)
pw=sync_playwright().start()
b=pw.chromium.launch(executable_path=os.environ.get('EPO_CHROMIUM'),args=['--no-sandbox','--disable-gpu','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
t=b.new_context(viewport={'width':1440,'height':900}).new_page()
t.set_default_timeout(20000)
t.set_default_navigation_timeout(25000)
t.on('pageerror',lambda e:print('ERROR',e))
t.on('console',lambda m:print(m.text[:180]) if m.type=='error' else None)
def txt(x):return t.get_by_text(x,exact=True).first
def click(a):txt(a).click()
def btn(a):t.get_by_title(a,exact=True).first.click()
def shot(a):
 import json
 t.wait_for_timeout(400);t.screenshot(path='shots/'+a+'.png')
 if os.path.isfile('getdom.js'):
  os.makedirs('layout',exist_ok=True)
  with open('layout/'+a+'.json','w') as f:json.dump(t.evaluate(open('getdom.js').read()),f,ensure_ascii=False)
def start(scene='normal',actor='alex'):
 t.goto(os.environ.get('EPO_TEST_URL','http://127.0.0.1:4186/'));t.select_option('[name=actor]',actor);t.select_option('[name=scenario]',scene);click('進入工作區');t.wait_for_timeout(300)
start()
shot('01-Chat')
btn('週末走讀');shot('02-Room')
btn('Harbor Collective');shot('03-Group')
click('design');shot('04-Channel')
click('每週會議');click('加入語音');t.wait_for_timeout(600);shot('05-Meeting')
click('design');shot('06-Dock')
t.locator('.find input').focus();t.locator('.find input').fill('河濱');shot('07-Search')
btn('個人設定');click('外觀');click('編輯');shot('08-Appearance');t.locator('.themes button').nth(1).click();shot('09-Dark');t.locator('.themes button').nth(2).click();shot('10-Contrast');t.locator('.themes button').nth(0).click();click('安全與裝置');shot('11-Security');btn('關閉設定');btn('掛斷');btn('結束搜尋');btn('更多');click('設定');click('權限與例外');click('編輯');shot('12-Rights')
t.get_by_role('switch',name='完整權限模式').click();shot('13-Detail')
btn('關閉設定');btn('Maya Chen');t.locator('header .line').first.click();shot('14-Profile')
btn('返回');t.set_viewport_size({'width':390,'height':844});shot('15-Mobile')
btn('返回');shot('16-List');btn('個人設定');click('外觀');shot('17-MobileSettings')
print('OK')
