exec(open('deep.py').read().split('for fn in [security')[0])
def restore():
 start();settings();click('安全與裝置');click('備份與還原');click('檢查隔離備份');txt('準備還原').wait_for(timeout=6500);click('準備還原');click('還原並鎖定');snap('restore-warning');click('確認');wait();check('已鎖定');click('解鎖本機體驗');wait();snap('after-unlock')
def share():
 start();go('每週會議');click('加入語音');wait();click('會議文字');snap('meeting-text');click('收起聊天');click('視訊排列');snap('video-view');click('語音排列');btn('分享螢幕');wait(650);snap('sharing')
 if not txt('隱藏參與者').is_visible():
  print(t.locator('body').inner_text()[-120:]);check('未取得裝置或共享權限');btn('掛斷');print('share unavailable');return
 click('隱藏參與者');assert t.locator('.participants').count()==0;snap('sharing-only');click('顯示參與者');assert t.locator('.participants').count();btn('停止共享');btn('掛斷')
def answer():
 start('incoming');click('接聽');wait();btn('週末走讀');btn('Grace Yu');btn('語音通話');snap('switch');click('掛斷並切換');wait();assert t.get_by_title('掛斷').count()==1;btn('掛斷')
def invite():
 start();btn('週末走讀');btn('更多');click('設定');click('邀請與審核');click('建立邀請碼');t.fill('[name=name]','戶外課程');t.check('[name=approval]');snap('new-invite');click('建立');wait();check('戶外課程');snap('invite-created');click('操作記錄');wait();snap('logs')
def signup():
 start();btn('附件');click('活動');click('接龍');t.fill('[name=text]','報名確認');click('發佈');wait();click('參與');t.fill('[name=item]','週末集合');click('加入');wait();check('週末集合');snap('participate');click('截止');click('確認');wait();check('已截止')
def attachments():
 start();t.locator('.flow .file').first.click();snap('file-open');click('返回原訊息');t.locator('.bubble img').first.click();snap('media-open')
for f in [restore,share,answer,invite,signup,attachments]:
 clean();run(f.__name__,f)
print('ERRORS',errors,failures)
assert not failures and not errors
