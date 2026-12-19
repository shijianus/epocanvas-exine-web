import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import ts from 'typescript';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe,expect,it} from 'vitest';
import {createWorkbench} from '../adapters/testing/workbench';
import {ProtocolInspector} from '../products/web/src/features/inspector/ProtocolInspector';
import type {OwnerAction} from '../shared/core-ports/ui-owner';

/** Dependency/action audit of the actual ordinary product entry, not an unused diagnostic component. */
function productGraph(){
  const found=new Map<string,ts.SourceFile>();
  const visit=(path:string)=>{
    if(found.has(path))return;
    const source=ts.createSourceFile(path,readFileSync(path,'utf8'),ts.ScriptTarget.Latest,true,path.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);found.set(path,source);
    for(const statement of source.statements){
      if(!ts.isImportDeclaration(statement)||!ts.isStringLiteral(statement.moduleSpecifier)||statement.importClause?.isTypeOnly)continue;
      const name=statement.moduleSpecifier.text;if(!name.startsWith('.'))continue;
      const base=resolve(dirname(path),name);const next=[base+'.ts',base+'.tsx',resolve(base,'index.ts'),resolve(base,'index.tsx')].find(existsSync);
      if(next)visit(next);
    }
  };
  visit(resolve('products/web/src/app/App.tsx'));return found;
}
function walk(node:ts.Node,visitor:(node:ts.Node)=>void){visitor(node);ts.forEachChild(node,child=>walk(child,visitor));}

describe('Site diagnostic boundary and product disclosure',()=>{
  it('keeps the actual ordinary App dependency graph free of testing adapters and Site diagnostic views',()=>{
    const files=[...productGraph().keys()];expect(files.some(path=>path.endsWith('/features/chat/ChatView.tsx'))).toBe(true);expect(files.some(path=>path.endsWith('/features/flows/FlowPanel.tsx'))).toBe(true);
    for(const path of files){expect(path).not.toMatch(/\/adapters\/testing\/|\/site\//);expect(path).not.toMatch(/\/(ProtocolInspector|FaultConsole|StateAtlas|AssetGallery)\.tsx$/);}
  });
  it('contains no ordinary product call site for account switching, test faults or controlled send clocks',()=>{
    const forbiddenActions=new Set(['fault','reset-faults','source-variant','session-drop-result','pair-drop-result','pair-expire','switch-principal','revoke-channel']);
    const diagnosticMembers=new Set(['testControl','setHoldSend','fastForwardSend','executeCommand']);
    const violations:string[]=[];
    for(const [path,source] of productGraph())walk(source,node=>{
      if(ts.isPropertyAccessExpression(node)&&diagnosticMembers.has(node.name.text))violations.push(`${path}:${node.name.text}`);
      if(!ts.isObjectLiteralExpression(node))return;
      for(const property of node.properties)if(ts.isPropertyAssignment(property)&&(ts.isIdentifier(property.name)||ts.isStringLiteral(property.name))&&property.name.text==='type'&&ts.isStringLiteral(property.initializer)&&forbiddenActions.has(property.initializer.text))violations.push(`${path}:${property.initializer.text}`);
    });
    expect(violations).toEqual([]);
  });
  it('does not place organization scenario controls in the typed product port or accept them as product intentions',async()=>{
    const source=readFileSync(resolve('shared/core-ports/product-services.ts'),'utf8');expect(source).not.toContain('testControl');
    const {parseIntent}=await import('../demo-runtime/server/intent');
    for(const action of [{type:'switch-principal',principalId:'maya'},{type:'revoke-channel',channelId:'harbor-lounge'}])expect(()=>parseIntent({type:'organization',action})).toThrow();
  });
  it.each<readonly [string,OwnerAction]>([
    ['explicit session lock',{type:'session-lock'}],
    ['unqualified release',{type:'fault',name:'release',value:'unqualified'}],
    ['runtime integrity block',{type:'fault',name:'release',value:'runtime-blocked'}],
  ])('withdraws actual inspected plaintext on %s even if a diagnostic renderer remains mounted',async(_name,action)=>{
    const services=createWorkbench({fixture:'community'});services.mock.setFaults({delayMs:0});await services.initialize();
    try{
      const canary='PRIVATE-DIAGNOSTIC-RELEASE-CANARY';await services.saveDraft(canary);
      const snapshot=services.getSnapshot();const selectedFrames=snapshot.traces.filter(t=>JSON.stringify(t.value).includes(canary));expect(selectedFrames.length).toBeGreaterThan(0);
      const visible=renderToStaticMarkup(createElement(ProtocolInspector,{snapshot:{...snapshot,traces:selectedFrames},port:services,locale:'en',onClose:()=>{}}));expect(visible).toContain(canary);
      await services.owner.dispatch(action);
      const retired=services.getSnapshot();expect(retired.generation).toBeGreaterThan(snapshot.generation);expect(retired.organization).toBeUndefined();expect(retired.selected).toBe('');expect(retired.conversations).toEqual([]);expect(retired.messages).toEqual([]);
      const withdrawn=renderToStaticMarkup(createElement(ProtocolInspector,{snapshot:retired,port:services,locale:'en',onClose:()=>{}}));expect(withdrawn).not.toContain(canary);expect(withdrawn).not.toContain('Harbor Collective');expect(JSON.stringify(retired)).not.toContain(canary);
    }finally{services.dispose();}
  });
});
