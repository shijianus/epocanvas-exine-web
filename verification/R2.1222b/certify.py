import json,ast,collections,pathlib
P=pathlib.Path
def key(x):return x['scope'],x['page'],x['index']
def rows(files):
 for f in sorted(files):
  yield from map(json.loads,f.read_text().splitlines())
r=list(rows(P('rerun').glob('*.jsonl')))
assert len(r)==383 and sum('inventory' in x for x in r)==48
assert not [x for x in r if x.get('errors') or 'failure' in x]
ops={key(x):x for x in r if 'op' in x}
assert len(ops)==335
print(collections.Counter(x['result'] for x in ops.values()))
cases=json.load(open('cases.json'))
verified=[]
for n,x in enumerate(cases,1):
 y=json.load(open('results/%03d.json'%n))
 assert x['id']==n and all(y[k]==v for k,v in x.items()) and y['verified']
 assert key(x) in ops
 y['current']=ops[key(x)]['control']
 verified.append(y)
assert len(set(map(key,verified)))==200
checks=collections.Counter(int(l.split()[1]) for f in P().glob('check-*.log') for l in f.read_text().splitlines() if l.startswith('OK '))
assert checks==collections.Counter(range(1,201))
print('Deep checks',collections.Counter(x['scope'] for x in verified))
write={tuple(l[:3]):l[3] for f in P().glob('persist-*.log') for s in f.read_text().splitlines() if s.startswith('PASS [') for l in [json.loads(s[5:])]}
assert len(write)==131,len(write)
assert set(write)==set(map(key,json.load(open('writes.json'))))
for f in [*P().glob('check-*.log'),*P().glob('persist-*.log'),*map(P,'webqa.log tour.log lab.log verify.log visual.log sweep.log deep.log invite.log effects.log axis.log'.split())]:
 s=f.read_text()
 assert s.strip() and all(w not in s for w in ('Traceback','FAIL','TimeoutError','ERROR','AssertionError')),f
assert any('PASS tags duplicate' in f.read_text() for f in P().glob('persist-*.log'))
missing=set(ops)-set(write)-set(map(key,verified))
assert len(missing)==4 and all(ops[k]['control'] in ['加入草稿','新增標籤'] for k in missing)
sweep=list(rows([P('sweep.log')]))
assert len(sweep)==240 and all(x[3]<=1 and not x[-1] for x in sweep)
assert len(set(tuple(x[:2]) for x in sweep))==48
print('writes',len(write),'forms',len(missing),'layouts',len(sweep))
print(ast.literal_eval(P('tour.log').read_text().splitlines()[-1]))
json.dump(verified,open('verified.json','w'),indent=2,ensure_ascii=False)
import csv
info={key(x):x for x in verified}
with open('R2.1222b-Audit.csv','w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f)
 w.writerow(['範圍','設定頁','原索引','控件','補驗編號','核對方式','結果','證據'])
 for k,op in sorted(ops.items()):
  ident=''
  if k in info:
   item=info[k];ident=item['id'];how='下級互動';result=item['verified'];proof='verified.json'
  elif k in write:
   how='儲存與重新登入';result=write[k] if isinstance(write[k],str) else json.dumps(write[k],ensure_ascii=False);proof='persist-'+k[0]+'*.log'
   if k[1]=='音訊與視訊' and k[2]==3:result='失效裝置保留選值且停用預覽，改選系統預設儲存重開、影像正常'
  elif k[0]=='Account':
   how='標籤';result='重名阻擋，合法名稱新增、對話勾選、重開、上移與移除';proof='persist-Account-0.log'
  else:
   how='邀請';result='加入草稿並儲存，重開讀取用量，申請和批准後撤銷';proof='check-'+k[0]+'*inviteB*.log'
  w.writerow([*k,op['control'].split('\n')[0],ident,how,result,proof])
assert len(list(rows(P('rerun').glob('*.jsonl'))))==383
assert len(list(P('rerun').glob('*.png')))==48
for src in ['lab','verify']:
 log=P(src+'.log').read_text()
 assert log.count('visible 0')==3 and log.count('visible 1')==1 and 'PASS revoked' in log
assert 'PASS unavailable retained' in P('persist-Account-0.log').read_text() or 'PASS ["Account", "音訊與視訊", 3,' in P('persist-Account-0.log').read_text()
assert 'PASS Maya muted' in P('effects.log').read_text()
assert 'OK' in P('webqa.log').read_text()
assert len(P('axis.log').read_text().splitlines())==12
tour=ast.literal_eval(P('tour.log').read_text().splitlines()[-1])
assert not tour['problems'] and tour['scrolled'] and tour['focused'] and 'audio' in tour['sections']
print('PASS 335 separate controls with supplemental evidence')
