import ast,json
def lum(c):
 v=[int(c[i:i+2],16)/255 for i in (1,3,5)]
 return sum(w*(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x,w in zip(v,(.2126,.7152,.0722)))
result={}
for l in open('visual.log'):
 if not l.startswith('theme'):continue
 c=ast.literal_eval(l[l.index('{'):])['colors']
 theme=['light','dark','contrast'][int(l.split()[1])]
 result[theme]={}
 for a,b in [(1,0),(2,0),(2,7),(2,8),(2,9),(4,3),(4,6),(1,5),(2,5),(1,3)]:
  m,n=sorted(map(lum,[c[a],c[b]]))
  r=(n+.05)/(m+.05)
  result[theme][f'{a}/{b} {c[a]} on {c[b]}']=round(r,3)
  assert r>=4.5,(theme,a,b,r)
 print(theme,min(result[theme].values()))
json.dump(result,open('contrast.json','w'),indent=2)
