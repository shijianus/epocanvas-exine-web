import fs from 'node:fs';
import {createHash} from 'node:crypto';
const read=path=>fs.readFileSync(path,'utf8');
function palette(source){
 const result={};
 for(const m of read('products/web/src/styles/'+source+'.css').matchAll(/data-preview-theme=(light|dark|contrast)\]\s*\{([^}]+)\}/g)){
   result[m[1]]=Object.fromEntries([...m[2].matchAll(/--([\w-]+)\s*:\s*(#[A-Fa-f\d]{3,6})\s*;/g)].map(([,k,v])=>[k,v.toLowerCase()]));
 }
 return result;
}
function luminance(color){
 const h=color.slice(1);const rgb=h.length===3?[...h].map(c=>c+c):h.match(/../g);
 const [r,g,b]=rgb.map(c=>parseInt(c,16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
 return r*.2126+g*.7152+b*.0722;
}
const baseline=palette('tokens'),tokens=palette('folio'),checks=[],pending=[];
for(const mode of ['light','dark','contrast']){
 const values=tokens[mode];
 if(!values)throw Error('Missing palette '+mode);
 for(const [token,to] of Object.entries(values))if(baseline[mode]?.[token]!==to)pending.push({mode,token,from:baseline[mode]?.[token]??null,to});
 for(const [fg,bg] of [['text','surface'],['text','canvas'],['muted','canvas'],['muted','surface'],['muted','accent-soft'],['accent','surface'],['accent','accent-soft'],['on-accent','accent'],['on-rail','rail'],['on-rail','rail-alt'],['signal','rail-alt'],['private','canvas'],['space','canvas'],['own-text','own-bubble'],['own-muted','own-bubble'],['focus','surface']]){
   const [a,b]=[luminance(values[fg]),luminance(values[bg])].sort((x,y)=>y-x);
   const ratio=(a+.05)/(b+.05);
   checks.push({mode,fg,bg,ratio:+ratio.toFixed(3),pass:ratio>=4.5});
 }
}
const assets=fs.readdirSync('public/assets/folio',{recursive:true}).filter(name=>fs.statSync('public/assets/folio/'+name).isFile()).sort().map(name=>({name,sha256:createHash('sha256').update(fs.readFileSync('public/assets/folio/'+name)).digest('hex')}));
fs.mkdirSync('evidence/d04',{recursive:true});
fs.writeFileSync('evidence/d04/design.json',JSON.stringify({status:'UNAPPROVED ISOLATED CANDIDATE',tokens,pending,checks,assets},null,2));
const failures=checks.filter(c=>!c.pass); console.log(checks.length+' pairs',failures);
if(failures.length)process.exitCode=1;
