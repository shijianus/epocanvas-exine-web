#!/usr/bin/env python3
"""Actual local gateway/process smoke. Linux only, no browser/native OS qualification."""
import base64,json,os,pathlib,secrets,subprocess,sys,time,urllib.request,urllib.error
ROOT=pathlib.Path(__file__).resolve().parents[2]
QT=pathlib.Path(os.environ.get('EPOCANVAS_TEST_QT_PYTHON',str(ROOT/'products/desktop/.venv/bin/python')))
token=secrets.token_hex(32);results=[]
opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
def request(path,body=None,auth=True,origin=None):
    headers={'Authorization':'Bearer '+token} if auth else {}
    if body is not None:headers['Content-Type']='application/json'
    if origin:headers['Origin']=origin
    req=urllib.request.Request('http://127.0.0.1:47830'+path,data=json.dumps(body).encode() if body is not None else None,headers=headers)
    try:
        with opener.open(req,timeout=20) as r:return r.status,r.headers.get('Content-Type'),r.read()
    except urllib.error.HTTPError as e:return e.code,e.headers.get('Content-Type'),e.read()
def check(name,condition):
    results.append({'task':name,'status':'PASS' if condition else 'FAIL'})
    if not condition:raise AssertionError(name)
proc=subprocess.Popen([sys.executable,str(ROOT/'demo-runtime/remote/gateway.py'),'--cli',str(ROOT/'products/cli/dist/epocanvas-linux-amd64'),'--desktop-python',str(QT)],env={**os.environ,'EPOCANVAS_DEMO_TOKEN':token},cwd=ROOT,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
try:
    for _ in range(100):
        try:
            if request('/runtime/status',auth=False)[0]==401:break
        except OSError:time.sleep(.05)
    check('unauthorized requests refused',request('/runtime/status',auth=False)[0]==401)
    check('cross-origin control refused',request('/runtime/start',{},origin='https://attacker.invalid')[0]==401)
    check('fixed native and CLI processes launch',request('/runtime/start',{})[0]==200)
    frame=None
    for _ in range(100):
        response=request('/desktop/frame')
        if response[0]==200:frame=response;break
        time.sleep(.1)
    check('actual QWidget PNG returned',frame is not None and frame[1]=='image/png' and frame[2].startswith(b'\x89PNG\r\n\x1a\n'))
    check('native input coordinates bounded',request('/desktop/input',{'type':'click','x':-100,'y':0})[0]==400)
    check('no arbitrary runtime shell route',request('/shell',{'command':'whoami'})[0]==400)
    request('/cli/input',{'text':'help\r'})
    output=b''
    for _ in range(40):
        response=request('/cli/output');output+=base64.b64decode(json.loads(response[2]).get('bytes',''))
        if b'epocanvas' in output.lower() and b'help' in output.lower():break
        time.sleep(.1)
    check('output originates from actual Go PTY',b'epocanvas' in output.lower() and b'help' in output.lower())
    check('explicit stop terminates owned runtimes',request('/runtime/stop',{})[0]==200)
    check('stopped runtime cannot execute terminal input',request('/cli/input',{'text':'help\r'})[0]==409)
finally:
    proc.terminate()
    try:proc.wait(timeout=10)
    except subprocess.TimeoutExpired:proc.kill();proc.wait()
    out=ROOT/'verification/product/runtime';out.mkdir(parents=True,exist_ok=True)
    (out/'remote-gateway.json').write_text(json.dumps({'platform':'Linux headless','profile':'SYNTHETIC-BACKEND-ONLY','siteLive':'NOT_CONNECTED','tests':results,'pass':sum(r['status']=='PASS' for r in results),'fail':sum(r['status']=='FAIL' for r in results),'humanTests':0},indent=2)+'\n')
print(json.dumps({'pass':len(results),'fail':0,'siteLive':False}))
