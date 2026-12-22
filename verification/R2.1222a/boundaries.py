import sys
sys.argv.append('Account')
exec(open('branches.py').read().split('errors=[]')[0])
def control(i):t.locator('dialog footer button,.inlineForm footer button').nth(i).click()
def lock():
 enterScope('Account');click('鎖定工作階段');click('解鎖本機體驗')
 t.get_by_title('個人設定').first.wait_for();settings()
 click('離開工作區');control(0);assert main('.page').count()
 click('離開工作區');control(-1);txt('進入工作區').wait_for()
 print('PASS lock, unlock, exit cancelled and confirmed')
def leave(k):
 enterScope(k);main('button.row').first.wait_for();click('退出');main('button.red').click();control(0)
 assert main('button.red').count()
 main('button.red').click();control(-1)
 txt('不能更改同級、本人或最後管理員').wait_for()
 print('PASS',k,'cancel, last admin refusal')
for fn in [lambda:leave('Room'),lambda:leave('Channel'),lambda:leave('Group'),lock]:
 try:fn()
 except Exception:
  traceback.print_exc(limit=3);print(t.locator('body').inner_text()[-145:])
b.close()
