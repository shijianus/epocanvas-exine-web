import type { OwnerAction } from '../../shared/core-ports/ui-owner';
import type { OrganizationAction } from '../../shared/core-ports/organization';
import type { OrganizationTestAction } from '../../adapters/testing/organization';
import type { QuoteProjection } from '../../shared/core-ports/workbench-port';

export type TestIntent =
  | {type:'select-conversation';id:string}
  | {type:'compose';conversation:string;text:string;quote?:QuoteProjection}
  | {type:'save-draft';text:string}
  | {type:'send-message';text:string;quote?:QuoteProjection}
  | {type:'reconcile';id:string}
  | {type:'owner';action:OwnerAction}
  | {type:'organization';action:OrganizationAction}
  | {type:'clear-notice'|'advance-send-clock'}
  | {type:'hold-send';value:boolean};

function object(value:unknown):Record<string,unknown> {
  if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Expected a JSON object.');
  return value as Record<string,unknown>;
}
function exact(value:Record<string,unknown>,required:string[],optional:string[]=[]){
  if(required.some(k=>!(k in value))||Object.keys(value).some(k=>!required.includes(k)&&!optional.includes(k)))throw Error('Unknown or missing intent member.');
}
function string(value:unknown){if(typeof value!=='string')throw Error('Expected text.');return value;}
function boolean(value:unknown){if(typeof value!=='boolean')throw Error('Expected boolean.');return value;}
function choice(value:unknown,values:readonly unknown[]){if(!values.includes(value))throw Error('Value outside closed union.');}
function quote(value:unknown):QuoteProjection|undefined {
  if(value===undefined)return;
  const q=object(value);exact(q,['id','author','text']);
  return {id:string(q.id),author:string(q.author),text:string(q.text)};
}
const plainActions=new Set(['session-existing','session-drop-result','session-reconcile','session-unlock','session-lock','session-recover','session-logout','pair-begin','pair-compare','pair-import','pair-finish','pair-drop-result','pair-reconcile','pair-expire','migration-inspect','migration-new-device','migration-cutover','migration-reconcile','mnemonic-quiz','mnemonic-close','attachment-fetch','attachment-pause','attachment-resume','attachment-cancel','attachment-preview','attachment-close-preview','attachment-unsupported','export-confirm','export-cancel','backup-verify','backup-restore','backup-confirm-restore','shbf-check','mihr-request','reset-faults','consent-confirm','consent-cancel','consent-leave']);
const faults:Record<string,readonly unknown[]>={tls:['valid','failed'],crl:['current','expired'],release:['test-only','unqualified','update-required','update-rejected','runtime-blocked'],policy:['current','stale'],ssr:['standard','hardened','recovery'],backlog:[true,false],uv:[true,false],locked:[true,false],offline:[true,false]};
/** This parser validates a TEST harness intent, never an ECIPC method. */
export function parseOwner(value:unknown):OwnerAction {
  const a=object(value);const type=string(a.type);
  if(plainActions.has(type)){exact(a,['type']);return a as unknown as OwnerAction;}
  switch(type){
    case 'fault':exact(a,['type','name','value']);if(!Object.hasOwn(faults,string(a.name)))throw Error('Unknown fault');choice(a.value,faults[string(a.name)]!);break;
    case 'demo-boundary':exact(a,['type','attempt']);choice(a.attempt,['production-login','real-key-import','real-credential-input']);break;
    case 'migration-choice':exact(a,['type','choice']);choice(a.choice,['add','replace']);break;
    case 'device-revoke':case 'device-wipe':exact(a,['type','id']);string(a.id);break;
    case 'mnemonic-begin':exact(a,['type','mode']);choice(a.mode,['genesis','review']);break;
    case 'mnemonic-answer':exact(a,['type','correct']);boolean(a.correct);break;
    case 'source-variant':exact(a,['type','variant']);choice(a.variant,['verified','revoked','mismatch','partial','absent']);break;
    case 'export-begin':exact(a,['type','legacy']);boolean(a.legacy);break;
    case 'consent-request':exact(a,['type','channel']);if(string(a.channel).length>256)throw Error('Disclosure scope exceeds limit.');break;
    case 'unqualified-intent':exact(a,['type','flow']);choice(a.flow,['dasw','asset_consent']);break;
    default:throw Error('Unknown Owner action.');
  }
  return a as unknown as OwnerAction;
}
export function parseIntent(value:unknown):TestIntent {
  const a=object(value);const type=string(a.type);
  switch(type){
    case 'select-conversation':case 'reconcile':exact(a,['type','id']);string(a.id);break;
    case 'compose':exact(a,['type','conversation','text'],['quote']);string(a.conversation);string(a.text);quote(a.quote);break;
    case 'save-draft':exact(a,['type','text']);string(a.text);break;
    case 'send-message':exact(a,['type','text'],['quote']);string(a.text);quote(a.quote);break;
    case 'owner':exact(a,['type','action']);return {type,action:parseOwner(a.action)};
    case 'organization':exact(a,['type','action']);return {type,action:parseOrganization(a.action)};
    case 'clear-notice':case 'advance-send-clock':exact(a,['type']);break;
    case 'hold-send':exact(a,['type','value']);boolean(a.value);break;
    default:throw Error('Unknown test intent. No arbitrary commands are accepted.');
  }
  return a as unknown as TestIntent;
}

/** Local/product organization intentions. These never become new ECIPC methods. */
export function parseOrganization(value:unknown):OrganizationAction {
  const a=object(value);const type=string(a.type);
  switch(type){
    case 'select-independent-channels':exact(a,['type']);break;
    case 'select-group':exact(a,['type','groupId']);string(a.groupId);break;
    case 'select-space':exact(a,['type','groupId','spaceId']);string(a.groupId);if(a.spaceId!==null)string(a.spaceId);break;
    case 'open-contact':exact(a,['type','contactId']);string(a.contactId);break;
    case 'conversation-preference':exact(a,['type','conversationId','preference','value']);string(a.conversationId);choice(a.preference,['pinned','archived','muted']);boolean(a.value);break;
    default:throw Error('Unknown organization intent.');
  }
  if(Object.values(a).some(v=>typeof v==='string'&&v.length>256))throw Error('Organization identifier exceeds limit.');
  return a as unknown as OrganizationAction;
}
/** Separate test-control token is required. Not part of ProductServices or the normal intent endpoint. */
export function parseOrganizationControl(value:unknown):OrganizationTestAction {
  const a=object(value);const type=string(a.type);
  if(type==='switch-principal'){exact(a,['type','principalId']);choice(a.principalId,['alex','maya','sam']);}
  else if(type==='revoke-channel'){exact(a,['type','channelId'],['principalId']);if(string(a.channelId).length>256)throw Error('Identifier exceeds limit.');if(a.principalId!==undefined)choice(a.principalId,['alex','maya','sam']);}
  else throw Error('Unknown isolated organization control.');
  return a as unknown as OrganizationTestAction;
}
