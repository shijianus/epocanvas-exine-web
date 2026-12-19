#!/usr/bin/env python3
"""Local isolated display/PTY gateway. No shell, public listener or production profile.

Requires an explicit ephemeral EPOCANVAS_DEMO_TOKEN. A fresh gateway owns at most
one test session. Run a separate unprivileged sandbox/container per remote user.
This process-level implementation is NOT itself a container/security boundary.
"""
from __future__ import annotations
import argparse, base64, hashlib, hmac, json, os, pathlib, secrets, select, signal, subprocess, sys, threading, time, urllib.request, urllib.error
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import pty
ROOT=pathlib.Path(__file__).resolve().parents[2]
STATIC=pathlib.Path(__file__).resolve().parent/'static'
MAX_BODY=65536

class Runtime:
    def __init__(self, cli:pathlib.Path, desktop_python:pathlib.Path, token:str):
        if len(token)<32 or not token.isascii():raise ValueError('Ephemeral token must contain at least32ASCII characters.')
        # Preserve the virtual-environment invocation path: resolving the Python
        # symlink selects the base interpreter and loses the pinned Qt packages.
        self.token=token;self.cli=cli.resolve();self.desktop_python=desktop_python.expanduser().absolute();self.child=[];self.master=None;self.desktop_token=secrets.token_hex(32);self.lock=threading.RLock();self.expires=time.monotonic()+900;self.started=False
        if not self.cli.is_file() or not self.desktop_python.is_file():raise ValueError('Actual CLI executable and Python interpreter must exist.')
        self.cli_hash=hashlib.sha256(self.cli.read_bytes()).hexdigest()
    def start(self):
        with self.lock:
            if self.started:return
            if hashlib.sha256(self.cli.read_bytes()).hexdigest()!=self.cli_hash:raise RuntimeError('Pinned CLI artifact changed.')
            safe_env={k:v for k,v in os.environ.items() if k in {'PATH','LANG','LC_ALL','SYSTEMROOT'}}
            safe_env.update({'LANG':'C.UTF-8','QT_QPA_PLATFORM':'offscreen','PYTHONDONTWRITEBYTECODE':'1'})
            backend=subprocess.Popen(['node',str(ROOT/'build/runtime/test-server.mjs'),'--port','47831'],cwd=ROOT,env=safe_env,stdin=subprocess.DEVNULL,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,start_new_session=True);self.child.append(backend)
            assert backend.stdout is not None
            ready,_,_=select.select([backend.stdout],[],[],15)
            if not ready or not backend.stdout.readline().startswith(b'{"event":"test-runtime-ready"'):
                self.stop();raise RuntimeError('Owned application service did not signal readiness. No existing process is reused.')
            qt_env={**safe_env,'EPOCANVAS_REMOTE_DISPLAY_TOKEN':self.desktop_token}
            desktop=subprocess.Popen([str(self.desktop_python),str(ROOT/'products/desktop/launcher.py'),'--profile','synthetic','--remote-display-port','47832'],cwd=ROOT,env=qt_env,stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,start_new_session=True);self.child.append(desktop)
            master,slave=pty.openpty();self.master=master
            cli=subprocess.Popen([str(self.cli),'--profile','synthetic','--endpoint','http://127.0.0.1:47831'],cwd=ROOT,env={**safe_env,'TERM':'xterm-256color'},stdin=slave,stdout=slave,stderr=slave,start_new_session=True);os.close(slave);self.child.append(cli)
            # A successful Popen is not native runtime readiness. Wait for this
            # owned child to serve authenticated Qt status before admitting a
            # remote session. Never attach to an unrelated existing provider.
            deadline=time.monotonic()+10
            native_ready=False
            opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
            while time.monotonic()<deadline:
                if desktop.poll() is not None or cli.poll() is not None:break
                try:
                    req=urllib.request.Request('http://127.0.0.1:47832/status',headers={'Authorization':'Bearer '+self.desktop_token})
                    with opener.open(req,timeout=.5) as response:
                        evidence=json.loads(response.read(8192))
                        native_ready=response.status==200 and evidence.get('renderer')=='Qt Widgets' and evidence.get('backend')=='SYNTHETIC-BACKEND-ONLY' and evidence.get('production') is False
                    if native_ready:break
                except (OSError,ValueError):pass
                time.sleep(.05)
            if not native_ready:
                self.stop();raise RuntimeError('Owned native Qt application did not become ready; no runtime success is asserted.')
            self.started=True;self.expires=time.monotonic()+900
    def stop(self):
        with self.lock:
            for proc in reversed(self.child):
                if proc.poll() is None:
                    proc.terminate()
                    try:proc.wait(timeout=3)
                    except subprocess.TimeoutExpired:proc.kill();proc.wait(timeout=3)
            self.child.clear()
            if self.master is not None:os.close(self.master);self.master=None
            self.started=False
    def desktop(self,path,body=None):
        if not self.started:raise RuntimeError('Start an actual runtime first.')
        req=urllib.request.Request('http://127.0.0.1:47832'+path,data=body,headers={'Authorization':'Bearer '+self.desktop_token,**({'Content-Type':'application/json'} if body is not None else {})})
        try:
            with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req,timeout=5) as r:return r.status,r.headers.get('Content-Type','application/octet-stream'),r.read(4*1024*1024)
        except urllib.error.HTTPError as e:return e.code,e.headers.get('Content-Type','application/json'),e.read(MAX_BODY)

def run(port:int,runtime:Runtime):
    class Handler(BaseHTTPRequestHandler):
        def log_message(self,*_args):pass # Never log tokens, input or plaintext.
        def reply(self,status:int,body:bytes,kind='application/json'):
            self.send_response(status);self.send_header('Content-Type',kind);self.send_header('Content-Length',str(len(body)));self.send_header('Cache-Control','no-store');self.send_header('X-Content-Type-Options','nosniff');self.end_headers();self.wfile.write(body)
        def json(self,status:int,value):self.reply(status,json.dumps(value).encode())
        def authorized(self):
            if self.headers.get('Host') not in {f'127.0.0.1:{port}',f'localhost:{port}'}:return False
            origin=self.headers.get('Origin')
            if origin and origin not in {f'http://127.0.0.1:{port}',f'http://localhost:{port}'}:return False
            return hmac.compare_digest(self.headers.get('Authorization',''),'Bearer '+runtime.token)
        def do_GET(self):
            if self.path in {'/','/index.html','/display.js','/display.css'}:
                file=STATIC/('index.html' if self.path=='/' else self.path[1:]);kind={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css'}[file.suffix]
                self.reply(200,file.read_bytes(),kind);return
            if not self.authorized():self.json(401,{'error':'UNAUTHORIZED'});return
            if self.path=='/runtime/status':self.json(200,{'running':runtime.started,'os':sys.platform,'render':'actual Qt offscreen widgets / real Go PTY','qualification':'SYNTHETIC-BACKEND-ONLY','expiresIn':max(0,int(runtime.expires-time.monotonic()))});return
            if self.path in {'/desktop/frame','/desktop/status'}:
                try:
                    status,kind,body=runtime.desktop(self.path.replace('/desktop',''));self.reply(status,body,kind)
                except (OSError,RuntimeError):self.json(503,{'error':'NATIVE_PROCESS_UNAVAILABLE'})
                return
            if self.path=='/cli/output':
                if runtime.master is None:self.json(409,{'error':'NO_CLI_PROCESS'});return
                ready,_,_=select.select([runtime.master],[],[],.05)
                try:data=os.read(runtime.master,16384) if ready else b''
                except OSError:data=b''
                self.json(200,{'bytes':base64.b64encode(data).decode(),'actualProcess':True});return
            self.json(404,{'error':'UNKNOWN_ROUTE'})
        def do_POST(self):
            if not self.authorized():self.json(401,{'error':'UNAUTHORIZED'});return
            size=int(self.headers.get('Content-Length','0'))
            if size>MAX_BODY or size<0:self.json(413,{'error':'BODY_LIMIT'});return
            if self.headers.get('Content-Type')!='application/json':self.json(415,{'error':'JSON_REQUIRED'});return
            try:
                body=self.rfile.read(size);value=json.loads(body)
                if self.path=='/runtime/start' and value=={}:runtime.start();self.json(200,{'started':True,'qualification':'SYNTHETIC-BACKEND-ONLY'});return
                if self.path=='/runtime/stop' and value=={}:runtime.stop();self.json(200,{'stopped':True});return
                if self.path=='/desktop/input':
                    status,kind,content=runtime.desktop('/input',body);self.reply(status,content,kind);return
                if self.path=='/cli/input':
                    if set(value)!={'text'} or not isinstance(value['text'],str) or len(value['text'].encode())>8192:raise ValueError('Invalid terminal input')
                    if runtime.master is None:raise RuntimeError('No actual CLI process')
                    os.write(runtime.master,value['text'].encode('utf-8'));self.json(200,{'written':True});return
                self.json(400,{'error':'CLOSED_RUNTIME_ROUTE'})
            except (OSError,RuntimeError,ValueError):
                if self.path=='/runtime/start':runtime.stop()
                self.json(409,{'error':'ACTUAL_PROCESS_REJECTED','detail':'Inspect local runtime qualification; no synthetic success was returned.'})
    server=ThreadingHTTPServer(('127.0.0.1',port),Handler)
    def reaper():
        while True:
            time.sleep(1)
            if runtime.started and time.monotonic()>runtime.expires:runtime.stop()
    threading.Thread(target=reaper,daemon=True).start()
    print(json.dumps({'url':f'http://127.0.0.1:{port}','profile':'SYNTHETIC-BACKEND-ONLY','nativeOnlineSite':'NOT_CONNECTED','tokenLogged':False}),flush=True)
    def terminate(_signum,_frame):
        runtime.stop();raise SystemExit(0)
    signal.signal(signal.SIGTERM,terminate);signal.signal(signal.SIGINT,terminate)
    try:server.serve_forever()
    finally:runtime.stop();server.server_close()

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--port',type=int,default=47830);parser.add_argument('--cli',type=pathlib.Path,required=True);parser.add_argument('--desktop-python',type=pathlib.Path,required=True);args=parser.parse_args()
    if sys.platform!='linux':parser.error('This gateway is a Linux PTY provider. It does not impersonate Windows/macOS/mobile.')
    if not 1024<=args.port<=65535:parser.error('Port outside allowed range')
    token=os.environ.pop('EPOCANVAS_DEMO_TOKEN','');run(args.port,Runtime(args.cli,args.desktop_python,token))
