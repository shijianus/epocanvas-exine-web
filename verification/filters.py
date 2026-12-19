exec(open('deep.py').read().split('for fn in [security')[0])
def filters():
 start();typebox('待補');find('河濱')
 for k in ['私聊','Room','Group','Space','Channel','全部']:
  t.locator('.scope').click();t.locator('.popup').get_by_text(k,exact=True).click();wait(300);assert t.locator('.scope').inner_text().strip()==k
 for sel in ['.choices.fine']:
  items=t.locator(sel+' button')
  print('set',items.all_inner_texts())
  for i,key in enumerate(items.all_inner_texts()):
   items.nth(i).click();wait(240)
   assert items.nth(i).evaluate("el=>el.classList.contains('selected')"),key
   assert t.locator('.find input').input_value()=='河濱'
   assert t.locator('.results').inner_text().strip()!='…'
   print('filter',key,t.locator('.results .row').count())
  items.first.click()
 t.locator('.find input').fill('xyz000z');wait(250);check('找不到相符項目');btn('結束搜尋');assert not t.locator('.results').count();assert t.locator('textarea').input_value()=='待補'
def results():
 for query in ['河濱','週末走讀','Harbor Collective','design','專案']:
  start();find(query);
  if query=='專案':t.locator('.scope').click();t.locator('.popup').get_by_text('Space',exact=True).click();wait(360)
  first=t.locator('.results .row').first;first.wait_for(state='visible');print('result',query,first.inner_text());first.click();snap('result-'+query)
def incoming():
 start('incoming');print('call',t.locator('body').inner_text()[-160:]);snap('incoming-call')
def mobile():
 for width in [320,390,430,768,1024,1366,1920]:
  t.set_viewport_size(dict(width=width,height=800))
  start()
  if not t.get_by_title('個人設定').is_visible():t.locator('[title=返回]:visible').first.click()
  settings()
  for i in ['外觀','安全與裝置','隱私與例外']:
   if not t.locator('aside.settings').is_visible():t.locator('main.preferences').get_by_title('返回',exact=True).click()
   click(i);snap(str(width)+'-'+i)
  leave()
for f in [filters,results,incoming,mobile]:
 clean();run(f.__name__,f)
print('ERRORS',errors,failures)
assert not failures and not errors
