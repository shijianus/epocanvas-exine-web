import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

// Authored code/resources for every product and the Site/runtime. Build outputs,
// SDK caches and evidence are deliberately outside the source fingerprint.
const roots=[
  'products','shared','adapters','contracts','test-environment','demo-runtime',
  'site/source','site/deployment','site/demo','public/assets','scripts','ci','tests',
  'package.json','package-lock.json','tsconfig.json','vite.config.ts',
  'playwright.config.ts','index.html','VERSION',
];
const excludedDirectories=new Set([
  'build','dist','target','node_modules','__pycache__','.git','.gradle','.idea',
  '.venv','.venv-desktop','.cache','.pytest_cache','.mypy_cache','.build',
  '.swiftpm','DerivedData','xcuserdata','Pods','SDK','sdk','toolchains',
  'logs','reports','test-results','playwright-report',
]);
function authored(relative){
  const normalized=relative.replaceAll('\\','/');const parts=normalized.split('/');
  if(parts.some(p=>excludedDirectories.has(p)||p.toLowerCase().startsWith('.env')))return false;
  const name=parts.at(-1)??'';
  if(/\.(?:pyc|pyo|log|tsbuildinfo)$/.test(name)||name==='.DS_Store'||name==='local.properties')return false;
  if(normalized.startsWith('products/desktop/')&&(name==='BUILD.json'||name.endsWith('.spec')))return false;
  return true;
}
function walk(relative,out){
  if(!authored(relative)||!fs.existsSync(relative))return;
  const stat=fs.lstatSync(relative);
  if(stat.isSymbolicLink())throw Error(`Source identity cannot follow an external symbolic link: ${relative}`);
  if(stat.isDirectory()){
    for(const name of fs.readdirSync(relative).sort())walk(path.join(relative,name),out);
  }else if(stat.isFile()){
    // Normalize before sorting, so a Windows separator cannot reorder the same
    // authored tree (for example dir/file versus dir0) into a different digest.
    out.push(relative.split(path.sep).join('/'));
  }
}
function sameDirectory(a,b){
  const normalize=value=>{
    let result=fs.realpathSync(path.resolve(value));
    if(process.platform==='win32')result=result.replaceAll('\\','/').toLowerCase();
    return result;
  };
  return normalize(a)===normalize(b);
}
function dirtyAuthoredTree(){
  const output=execFileSync('git',['status','--porcelain=v1','-z','--untracked-files=all','--',...roots],{encoding:'utf8',stdio:['ignore','pipe','ignore']});
  const entries=output.split('\0');
  for(let i=0;i<entries.length;i++){
    const entry=entries[i];if(!entry)continue;
    const status=entry.slice(0,2),name=entry.slice(3);
    const original=/[RC]/.test(status)?entries[++i]:undefined;
    if(authored(name)||original&&authored(original))return true;
  }
  return false;
}
const fingerprintScope='authored-all-products-site-runtime-v1';
const fullCommit=/^[0-9a-f]{40}$/;
function revisionRecord(){
  try{
    const stat=fs.lstatSync('SOURCE_REVISION.json');
    if(!stat.isFile()||stat.isSymbolicLink()||stat.size>65536)return {};
    const value=JSON.parse(fs.readFileSync('SOURCE_REVISION.json','utf8'));
    return value&&typeof value==='object'&&!Array.isArray(value)?value:{};
  }catch{return {};}
}
function sameCommittedBytes(files,blobHashes,checkoutCommit){
  // git status can omit ignored files or assume-unchanged entries. Identity
  // cannot: compare every hashed authored byte with the actual committed tree.
  const entries=execFileSync('git',['ls-tree','-r','--full-tree','-z',checkoutCommit,'--',...roots],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).split('\0');
  const committed=new Map();
  for(const entry of entries){
    if(!entry)continue;
    const tab=entry.indexOf('\t');if(tab<0)return false;
    const relative=entry.slice(tab+1);
    if(!authored(relative))continue;
    const [,type,hash]=entry.slice(0,tab).split(' ');
    if(type!=='blob')return false;
    committed.set(relative,hash);
  }
  return committed.size===files.length&&files.every(file=>committed.get(file.replaceAll('\\','/'))===blobHashes.get(file));
}
function recordMatchesBytes(recorded,version,sourceFingerprint){
  return typeof recorded.commit==='string'&&fullCommit.test(recorded.commit)&&recorded.version===version&&
    recorded.fingerprintScope===fingerprintScope&&recorded.sourceFingerprint===sourceFingerprint&&
    recorded.buildId===`eccp-v8-product-${version}+${recorded.commit.slice(0,12)}`;
}
function canAnchor(recorded,checkoutCommit){
  try{
    if(execFileSync('git',['cat-file','-t',recorded.commit],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()!=='commit')return false;
    execFileSync('git',['merge-base','--is-ancestor',recorded.commit,checkoutCommit],{stdio:'ignore'});
    const changes=execFileSync('git',['diff','--name-only','--no-renames','-z',recorded.commit,checkoutCommit,'--',...roots],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).split('\0');
    return changes.every(name=>!name||!authored(name));
  }catch{return false;}
}
export function sourceIdentity(){
  const recorded=revisionRecord();
  const discovered=[];for(const p of roots)walk(p,discovered);
  const files=[...new Set(discovered)].sort(),blobHashes=new Map();
  const digest=createHash('sha256');
  for(const file of files){
    const bytes=fs.readFileSync(file);
    digest.update(file.replaceAll('\\','/'));digest.update('\0');digest.update(bytes);digest.update('\0');
    blobHashes.set(file,createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex'));
  }
  const version=JSON.parse(fs.readFileSync('package.json','utf8')).version;
  const sourceFingerprint=digest.digest('hex');
  let top=null;
  try{top=execFileSync('git',['rev-parse','--show-toplevel'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();}catch{/* A source export may have no repository. */}
  let checkoutCommit=null,commit='source-export',sourceDirty=false,provenanceMode='source-export';
  const recordedFingerprintMatches=recordMatchesBytes(recorded,version,sourceFingerprint);
  if(top&&sameDirectory(top,process.cwd())){
    // Once a repository is detected, inspection failure is an error. It must
    // not silently enter the less assertive no-Git export path.
    checkoutCommit=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();
    commit=checkoutCommit;provenanceMode='checkout';
    sourceDirty=dirtyAuthoredTree()||!sameCommittedBytes(files,blobHashes,checkoutCommit);
    if(!sourceDirty&&recordedFingerprintMatches&&canAnchor(recorded,checkoutCommit)){
      commit=recorded.commit;provenanceMode='recorded-ancestor';
    }
  }else if(typeof recorded.commit==='string'&&fullCommit.test(recorded.commit)){
    // No repository means no verified ancestry, even if exported bytes match.
    // Retain its claim as provenance only; effective identity is source-export.
    provenanceMode='export-record';
  }
  return {
    version,commit,checkoutCommit,sourceDirty,sourceFingerprint,fingerprintScope,
    provenanceMode,recordedFingerprintMatches,
    ...(provenanceMode==='export-record'?{recordedSourceCommit:recorded.commit}:{}),
    buildId:`eccp-v8-product-${version}+${commit.slice(0,12)}${sourceDirty?'.working-tree':''}`,
    profile:'test-only',qualification:'SYNTHETIC-BACKEND-ONLY',productionWeb:'BLOCKED_BY_R29_NC003',
  };
}
