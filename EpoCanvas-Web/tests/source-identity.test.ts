import { afterEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

interface Identity {
 version:string;commit:string;checkoutCommit:string|null;buildId:string;sourceDirty:boolean;
 sourceFingerprint:string;fingerprintScope:string;provenanceMode:string;
 recordedSourceCommit?:string;recordedFingerprintMatches:boolean;
}
const temporary:string[]=[];
afterEach(()=>{for(const dir of temporary.splice(0))fs.rmSync(dir,{recursive:true,force:true});});
function temporaryDirectory(){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'epocanvas-identity-'));temporary.push(dir);return dir;}
function git(dir:string,...args:string[]){return execFileSync('git',args,{cwd:dir,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();}
function identity(dir:string):Identity{
 return JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',"import {sourceIdentity} from './scripts/source-identity.mjs';console.log(JSON.stringify(sourceIdentity()));"],{cwd:dir,encoding:'utf8'})) as Identity;
}
function write(dir:string,name:string,value:string){const target=path.join(dir,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,value);}
function commit(dir:string,message:string){git(dir,'add','.');git(dir,'commit','-qm',message);return git(dir,'rev-parse','HEAD');}
function setup(){
 const dir=temporaryDirectory();git(dir,'init','-q','-b','main');git(dir,'config','user.name','Source identity test');git(dir,'config','user.email','identity-test@invalid.example');
 write(dir,'package.json',JSON.stringify({type:'module',version:'2.2.0'}));
 write(dir,'products/sample/content.txt','original authored bytes\n');
 write(dir,'scripts/source-identity.mjs',fs.readFileSync(path.resolve('scripts/source-identity.mjs'),'utf8'));
 const sourceCommit=commit(dir,'authored source');const initial=identity(dir);
 return {dir,sourceCommit,initial};
}
function record(dir:string,value:unknown){write(dir,'SOURCE_REVISION.json',JSON.stringify(value));}
function delivery(dir:string,initial:Identity){
 record(dir,initial);write(dir,'verification/result.json','{"observed":true}\n');return commit(dir,'delivery evidence only');
}

describe('source identity anchors only exact committed authored bytes',()=>{
 it('retains the source ancestor across a delivery-only commit and exposes real HEAD',()=>{
  const {dir,sourceCommit,initial}=setup();const checkout=delivery(dir,initial);const current=identity(dir);
  expect(current).toMatchObject({commit:sourceCommit,checkoutCommit:checkout,sourceDirty:false,provenanceMode:'recorded-ancestor',sourceFingerprint:initial.sourceFingerprint,buildId:initial.buildId});
  expect(checkout).not.toBe(sourceCommit);
 });

 it('rejects dirty source and does not inherit a stale anchor after an authored commit',()=>{
  const {dir,initial}=setup();const checkout=delivery(dir,initial);
  write(dir,'products/sample/content.txt','changed source\n');let current=identity(dir);
  expect(current.commit).toBe(checkout);expect(current.sourceDirty).toBe(true);expect(current.provenanceMode).toBe('checkout');
  const changedCommit=commit(dir,'authored change');current=identity(dir);
  expect(current.commit).toBe(changedCommit);expect(current.sourceDirty).toBe(false);expect(current.recordedFingerprintMatches).toBe(false);
 });

 it('checks authored ancestor differences even when a forged record copies the current fingerprint',()=>{
  const {dir,initial}=setup();delivery(dir,initial);write(dir,'products/sample/content.txt','different committed source\n');
  const changedCommit=commit(dir,'changed source');const current=identity(dir);
  record(dir,{...initial,sourceFingerprint:current.sourceFingerprint});
  const checked=identity(dir);
  expect(checked.recordedFingerprintMatches).toBe(true);
  expect(checked.commit).toBe(changedCommit);expect(checked.provenanceMode).toBe('checkout');
 });

 it('rejects invalid, stale, malformed or option-like revision records',()=>{
  const {dir,initial}=setup();const checkout=delivery(dir,initial);
  const records:unknown[]=[
   null,[],{commit:['HEAD']},{...initial,commit:'--help'},{...initial,commit:'a'.repeat(39)},
   {...initial,version:'9.9.9'},{...initial,fingerprintScope:'different-scope'},
   {...initial,sourceFingerprint:'0'.repeat(64)},{...initial,buildId:'forged-build'},
  ];
  for(const value of records){record(dir,value);expect(identity(dir).commit).toBe(checkout);}
  write(dir,'SOURCE_REVISION.json','{invalid JSON');expect(identity(dir).commit).toBe(checkout);
  write(dir,'SOURCE_REVISION.json',' '.repeat(65537));expect(identity(dir).commit).toBe(checkout);
 });

 it('rejects a valid full commit SHA that is not an ancestor',()=>{
  const {dir,initial}=setup();const checkout=delivery(dir,initial);
  git(dir,'checkout','--orphan','unrelated');const unrelated=commit(dir,'unrelated root with identical authored bytes');git(dir,'checkout','main');
  record(dir,{...initial,commit:unrelated,buildId:`eccp-v8-product-2.2.0+${unrelated.slice(0,12)}`});
  const current=identity(dir);
  expect(current.recordedFingerprintMatches).toBe(true);expect(current.commit).toBe(checkout);expect(current.provenanceMode).toBe('checkout');
 });

 it('does not accept ignored untracked source or assume-unchanged modified bytes as clean',()=>{
  const {dir,initial}=setup();write(dir,'.gitignore','products/sample/ignored.txt\n');const checkout=delivery(dir,initial);
  write(dir,'products/sample/ignored.txt','uncommitted authored source\n');
  record(dir,{...initial,sourceFingerprint:identity(dir).sourceFingerprint});
  expect(identity(dir)).toMatchObject({commit:checkout,sourceDirty:true,provenanceMode:'checkout'});
  fs.rmSync(path.join(dir,'products/sample/ignored.txt'));git(dir,'update-index','--assume-unchanged','products/sample/content.txt');
  write(dir,'products/sample/content.txt','hidden working tree change\n');
  record(dir,{...initial,sourceFingerprint:identity(dir).sourceFingerprint});
  expect(identity(dir)).toMatchObject({commit:checkout,sourceDirty:true,provenanceMode:'checkout'});
 });

 it('labels no-Git export provenance separately and hashes changed or stale exported bytes',()=>{
  const {dir,initial}=setup();delivery(dir,initial);const exported=temporaryDirectory();
  fs.cpSync(dir,exported,{recursive:true,filter:source=>!source.split(path.sep).includes('.git')});
  let current=identity(exported);
  expect(current).toMatchObject({commit:'source-export',checkoutCommit:null,recordedSourceCommit:initial.commit,provenanceMode:'export-record',recordedFingerprintMatches:true});
  write(exported,'products/sample/content.txt','modified exported source\n');current=identity(exported);
  expect(current.commit).toBe('source-export');expect(current.recordedFingerprintMatches).toBe(false);expect(current.sourceFingerprint).not.toBe(initial.sourceFingerprint);
  record(exported,{...initial,version:'stale'});
  expect(identity(exported).recordedFingerprintMatches).toBe(false);
 });

 it('does not load a symbolic-link revision record',()=>{
  const {dir,initial}=setup();const checkout=delivery(dir,initial);
  fs.rmSync(path.join(dir,'SOURCE_REVISION.json'));
  const external=path.join(temporaryDirectory(),'record.json');fs.writeFileSync(external,JSON.stringify(initial));fs.symlinkSync(external,path.join(dir,'SOURCE_REVISION.json'));
  expect(identity(dir)).toMatchObject({commit:checkout,provenanceMode:'checkout',recordedFingerprintMatches:false});
 });
});
