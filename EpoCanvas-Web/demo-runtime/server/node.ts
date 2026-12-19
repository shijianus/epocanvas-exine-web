import { createServer } from 'node:http';
import { readFile,stat } from 'node:fs/promises';
import { resolve,extname,sep } from 'node:path';
import { Readable } from 'node:stream';
import { TestApplicationServer } from './application';

declare const __PRODUCT_IDENTITY__:{version:string;buildId:string;commit:string;sourceDirty:boolean;sourceFingerprint:string};
const args=process.argv.slice(2);
function argument(name:string,fallback:string){const i=args.indexOf(name);return i>=0?args[i+1]??fallback:fallback;}
if(args.some((arg,i)=>i%2===0&&!['--port','--static'].includes(arg))){process.stderr.write('Usage: node test-server.mjs [--port 47831] [--static /absolute/site-build]\n');process.exit(64);}
const port=Number(argument('--port','47831'));
if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Port must be 1024..65535');
const assets=resolve(argument('--static','dist'));
const build={...__PRODUCT_IDENTITY__,os:`${process.platform}/${process.arch}`};
const app=new TestApplicationServer(build);
const mime:Record<string,string>={'.woff2':'font/woff2','.webp':'image/webp','.html':'text/html; charset=utf-8','.js':'application/javascript','.mjs':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.zip':'application/zip','.md':'text/plain; charset=utf-8','.txt':'text/plain; charset=utf-8'};
const server=createServer(async(req,res)=>{
  try {
    if(![`127.0.0.1:${port}`,`localhost:${port}`,`10.0.2.2:${port}`].includes(req.headers.host??'')){res.writeHead(403);res.end('Loopback Host required');return;}
    const origin=`http://${req.headers.host}`;const url=new URL(req.url??'/',origin);
    if(url.pathname.startsWith('/v1/')){
      const abort=new AbortController();req.on('aborted',()=>abort.abort());res.on('close',()=>abort.abort());
      const request=new Request(url,{method:req.method,headers:req.headers as Record<string,string>,signal:abort.signal,...(req.method==='GET'||req.method==='HEAD'?{}:{body:Readable.toWeb(req) as ReadableStream<Uint8Array>,duplex:'half'})} as RequestInit);
      const response=await app.fetch(request);res.writeHead(response.status,Object.fromEntries(response.headers));
      if(response.body)Readable.fromWeb(response.body as import('node:stream/web').ReadableStream).pipe(res);else res.end();return;
    }
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return;}
    const standalone=process.env.ECCP_STANDALONE_WEB==='1';
    if(standalone&&url.pathname==='/web'){res.writeHead(302,{Location:'/web/'+url.search});res.end();return;}
    const route=standalone&&url.pathname.startsWith('/web/')?url.pathname.slice(4):url.pathname;
    let file=resolve(assets,`.${decodeURIComponent(route)}`);if(file!==assets&&!file.startsWith(assets+sep)){res.writeHead(403);res.end();return;}
    try{if((await stat(file)).isDirectory())file=resolve(file,'index.html');await stat(file);}catch{if(standalone){res.writeHead(404);res.end();return;}file=resolve(assets,url.pathname.startsWith('/web/')?'web/index.html':'index.html');}
    const data=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]??'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:data);
  }catch{if(!res.headersSent)res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({error:{code:'TEST_RUNTIME',message:'Test runtime failed; no operation was replayed.'}}));}
});
const timer=setInterval(()=>app.tick(),250);timer.unref();
server.listen(port,'127.0.0.1',()=>process.stdout.write(JSON.stringify({event:'test-runtime-ready',...build,url:`http://127.0.0.1:${port}`,qualification:'SYNTHETIC-BACKEND-ONLY',memoryOnly:true})+'\n'));
const stop=()=>{clearInterval(timer);app.dispose();server.close(()=>process.exit(0));};process.once('SIGTERM',stop);process.once('SIGINT',stop);
