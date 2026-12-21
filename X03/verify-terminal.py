"""Real PTY acceptance. Run with the Linux build and a dedicated loopback TEST service."""
import io,os,sys,subprocess as sp,pexpect,json,time,urllib.request,tempfile,hashlib,unicodedata
from pathlib import Path
root=Path(__file__).resolve().parent
out=Path(sys.argv[1]).resolve()
out.mkdir(exist_ok=True,parents=True)
bin=root/'products/cli/dist/epocanvas-linux-amd64'
screen=Path(sys.argv[2]).resolve()
shell=['/bin/bash']
if len(sys.argv)>3:
 u=Path(sys.argv[3]).resolve()/'usr'
 l=u/'lib/x86_64-linux-gnu'
 shell=[str(l/'ld-linux-x86-64.so.2'),'--library-path',str(l),str(u/'bin/bash')]
 print((u/'lib/os-release').read_text().splitlines()[0],hashlib.sha256(Path(shell[-1]).read_bytes()).hexdigest())
port=47934
base=f'http://127.0.0.1:{port}'
cmd=[str(bin),'--endpoint',base,'--fixture','standard']
for k in ('SSH_CLIENT','SSH_TTY','SSH_CONNECTION'): os.environ.pop(k,None)
def run(args,exitcode,expected,stdin=b'',env=None):
 r=sp.run(cmd+args,capture_output=True,input=stdin,env=env,timeout=8)
 text=(r.stdout+r.stderr).decode()
 assert r.returncode==exitcode and expected in text and 'HIDE_ME' not in text and not any(unicodedata.category(c) in ('Cc','Cf') and c not in '\n\r\t' for c in text),(args,r)
 if exitcode==3:assert not r.stdout,(args,r.stdout)
 print('PASS',repr(args[0]),expected,exitcode)
 with (out/'bytes.jsonl').open('a') as f:print(json.dumps(dict(args=args,exit=r.returncode,stdout=r.stdout.hex(),stderr=r.stderr.hex())),file=f)
 return r
def interact(path):
 env=dict(TERM='xterm-256color',PS1='X03 $ ',LC_ALL='C.UTF-8',PATH='/usr/bin:/bin',HOME=str(path),HISTFILE='/dev/null',CLI=str(bin))
 c=pexpect.spawn(shell[0],shell[1:]+['--noprofile','--norc','-i'],env=env,cwd=str(path),dimensions=(24,100),timeout=10)
 log=io.BytesIO(); c.logfile_read=log; c.delaybeforesend=.04
 sh=b'X03 $ ';ep='epocanvas › '.encode()
 c.expect_exact(sh)
 def send(t,match,prompt=ep):
  c.sendline(t.encode());c.expect_exact(match.encode());c.expect_exact(prompt)
 def shot(name,expected,absent='HIDE_ME'):
  raw=log.getvalue(); (out/(name+'.pty')).write_bytes(raw)
  img=sp.run([screen,'24','100',out/(name+'.png')],input=raw,stdout=sp.PIPE,check=True).stdout.decode()
  (out/(name+'.txt')).write_text(img)
  assert expected in img and absent not in img,name
  print('PASS',name,len(raw))
 try:
  send('tty && test -t 0 && test -t 1 && echo "$BASH_VERSION"','/dev/pts/',sh)
  send(f'ec() {{ "$CLI" --endpoint {base} --fixture standard "$@"; }}','standard',sh)
  send('ec','Terminal capture prevention is unavailable')
  send('connect','Connected to the isolated')
  send('security status','Release ')
  shot('X03','Layer')
  send('clear','ANSI clearing is not erasure')
  send('demo osc52','beforeafter')
  send('demo osc8','visible label')
  # Feed terminal characters via the product lexer, not shell expansion.
  shot('Sanitized','visible label','invalid.example')
  send('chat select sovereign','Selected: sovereign')
  send('message send --text "X03-native-check"','Message operation:')
  send('chat read','X03-native-check')
  shot('Read','visible label','invalid.example')
  send('clear','ANSI clearing is not erasure')
  send('help terminal','Terminal output and recording limits')
  send('history','1  security status')
  shot('Capture','ANSI clearing is not erasure','X03-native-check')
  assert b'X03-native-check' in log.getvalue().split(b'\x1b[2J')[-2]
  send('exit','exit',sh)
  send('printf "\\033[2J\\033[H"','\x1b[2J',sh)
  send('ec chat read > refused.txt; echo "redirect exit=$?"','redirect exit=3',sh)
  assert (path/'refused.txt').read_bytes()==b''
  send('ec chat read | cat; echo "pipe exit=${PIPESTATUS[0]}"','pipe exit=3',sh)
  send('SSH_TTY=/dev/pts/0 ec chat read; echo "SSH flag exit=$?"','SSH flag exit=3',sh)
  send('ec --json chat read; echo "JSON exit=$?"','JSON exit=3',sh)
  shot('Metadata','CLI_METADATA_ONLY','X03-native-check')
  send('ec --json security status','"rollback"',sh)
  send('ec version','Source SHA-256:',sh)
  shot('Recovery','SYNTHETIC-BACKEND-ONLY')
  c.sendline(b'exit');c.expect(pexpect.EOF);c.close();assert c.exitstatus==0
 finally:
  (out/'full.pty').write_bytes(log.getvalue())
  if c.isalive():c.close(force=True)
def tests():
 (out/'bytes.jsonl').write_bytes(b'')
 for payload in ['\x1b]52;c;HIDE_ME\a','\x1b]8;;HIDE_ME\x1b\\','\x9d52;c;HIDE_ME\x9c','\x1bPHIDE_ME\x1b\\','\x1b[2J\u202e','\x9b2K','\x1b]HIDE_ME']:
  tail='' if payload.endswith('HIDE_ME') else '尾'
  run(['help','測試'+payload+tail],2,'測試'+tail+'. Use help')
 run(['--\x1b]HIDE_ME\x07'],2,'INVALID_OPTION')
 for mode,target in [('osc8','visible label'),('osc52','beforeafter')]:
  assert json.loads(run(['--json','demo',mode],0,target).stdout)['data']=={'sanitized':target}
  y=run(['demo',mode],0,target).stdout
  assert b'invalid.example' not in y and b'c2VjcmV0' not in y
 for args in [['chat','read'],['--json','chat','read'],['chat','read','--json'],['--json','message','send','--text','HIDE_ME'],['--batch']]:
  r=run(args,3,'CLI_METADATA_ONLY',b'chat read\n' if '--batch' in args else b'')
  if '--json' in args:assert json.loads(r.stderr)['error']['code']=='CLI_METADATA_ONLY'
 run(['account','login','--password=HIDE_ME'],3,'SECRET_INGRESS_REFUSED')
 run(['--profile','production','status'],3,'PRODUCTION_INTEGRATION_BLOCKED')
 assert {'release','tls','rollback','session'}<=json.loads(run(['--json','security','status'],0,'rollback').stdout)['data'].keys()
 with tempfile.TemporaryDirectory() as d:interact(Path(d))
with (out/'service.log').open('w') as f:
 server=sp.Popen(['node',root/'build/runtime/test-server.mjs','--port',str(port)],cwd=root,stdout=f,stderr=f)
 try:
  for i in range(100):
   time.sleep(.06);assert server.poll() is None
   try:
    with urllib.request.urlopen(base+'/v1/health',timeout=1) as r:assert r.status==200
    break
   except OSError:pass
  else:raise TimeoutError
  tests()
 finally:
  server.terminate();server.wait(5)
