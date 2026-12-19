import { defineConfig } from 'vite';
import { Readable } from 'node:stream';
import { readFile,stat } from 'node:fs/promises';
import { resolve,extname,sep } from 'node:path';
import {sourceIdentity} from '../../scripts/source-identity.mjs';
import { TestApplicationServer } from '../../demo-runtime/server/application';
const identity=sourceIdentity();
const app=new TestApplicationServer({...identity,os:`${process.platform}/${process.arch}`});
const assets=resolve('dist');
const mime:Record<string,string>={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.zip':'application/zip','.md':'text/plain; charset=utf-8'};
export default defineConfig({server:{host:'0.0.0.0',allowedHosts:true},plugins:[{name:'same-source-test-preview',configureServer(server){
  const timer=setInterval(()=>app.tick(),250);timer.unref();server.httpServer?.once('close',()=>{clearInterval(timer);app.dispose();});
  server.middlewares.use(async(req,res)=>{
    try{
      const scheme=req.headers['x-forwarded-proto']==='https'?'https':'http';
      const url=new URL(req.url??'/',`${scheme}://${req.headers.host}`);
      if(url.pathname.startsWith('/v1/')){
        const abort=new AbortController();res.on('close',()=>abort.abort());
        const response=await app.fetch(new Request(url,{method:req.method,headers:req.headers as Record<string,string>,signal:abort.signal,...(['GET','HEAD'].includes(req.method??'GET')?{}:{body:Readable.toWeb(req) as ReadableStream<Uint8Array>,duplex:'half'})} as RequestInit));
        res.writeHead(response.status,Object.fromEntries(response.headers));if(response.body)Readable.fromWeb(response.body as import('node:stream/web').ReadableStream).pipe(res);else res.end();return;
      }
      let file=resolve(assets,`.${decodeURIComponent(url.pathname)}`);if(file!==assets&&!file.startsWith(assets+sep)){res.writeHead(403);res.end();return;}
      try{if((await stat(file)).isDirectory())file=resolve(file,'index.html');await stat(file);}catch{file=resolve(assets,url.pathname.startsWith('/web/')?'web/index.html':'index.html');}
      const data=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]??'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});res.end(data);
    }catch{res.writeHead(500);res.end('Preview unavailable. Build products and Site first.');}
  });
}}]});
