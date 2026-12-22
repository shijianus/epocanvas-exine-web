exec(open('review.py').read().split('\nstart()')[0])
start()
def dump():
 print(t.evaluate("()=>[document.hasFocus(), document.hidden, [...document.querySelectorAll('.thread strong')].map(n=>[n.parentElement.closest('.thread').title,n.innerText]),JSON.parse(localStorage.getItem('epo:rebuild1:isolated:5'))?.views, [...document.querySelectorAll('.msg')].map(m=>m.id)]"))
dump();btn('週末走讀');t.wait_for_timeout(650);dump();btn('Harbor Collective');click('design');t.wait_for_timeout(600);dump();btn('個人設定');shot('info');click('隱私與例外');shot('privacy');click('編輯');shot('privacyedit')
