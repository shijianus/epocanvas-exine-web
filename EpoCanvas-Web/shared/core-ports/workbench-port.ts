import type { OrganizationProjection } from './organization';

/** Presentation-facing port. No adapter, transport, Tauri or crypto dependencies. */
export type ConversationKind = 'sovereign' | 'group-e2ee' | 'semi-public';
export type SendState = 'send.witness-pending'|'send.source-admitted'|'send.backlog'|'send.uncertain';
export interface ConversationProjection {
  id:string; handle:string; name:string; subtitle:string; kind:ConversationKind; initials:string; hue:string;
  unread:number; preview:string; time:string;
  /** Actual local activity only; no fabricated remote presence or receipt. */
  activityAt?:number; latestSendState?:SendState;
  groupId?:string|null; spaceId?:string|null; pinned?:boolean; archived?:boolean; muted?:boolean; draftStatus?:'editing'|'saved'; draftPreview?:string;
}
export interface QuoteProjection { id:string; author:string; text:string; }
export interface MessageProjection { id:string; conversation:string; author:string; initials:string; text:string; time:string; own:boolean; state?:SendState; operationHandle?:string; operationId?:string; sentAt?:number; quote?:QuoteProjection; attachment?:boolean; }
export interface TraceProjection { id:number; at:number; direction:string; label:string; bytes:number; value:unknown; source:'ECIPC/1'|'SyntheticOwner'|'ViewModel'; }
export interface DraftProjection { handle:string; revision:string; conversation:string; text:string; }
/** In-memory composition, distinct from an acknowledged draft.save result. */
export interface ComposerProjection { conversation:string; text:string; quote?:Readonly<QuoteProjection>; revision:number; }
/** Local reading position, not a read receipt or visibility claim to a peer. */
export interface TimelineViewport { conversation:string; scrollTop:number; atBottom:boolean; }
export interface WorkbenchSnapshot {
  ready:boolean; connection:'connecting'|'ready'|'error'; nextRequestId:string; outstanding:number; selected:string;
  conversations:readonly ConversationProjection[]; messages:readonly MessageProjection[]; drafts:readonly DraftProjection[];
  composers:readonly ComposerProjection[]; viewports:readonly TimelineViewport[]; pendingSends:readonly string[];
  traces:readonly TraceProjection[]; notice:string; holdSend:boolean; lastOperation:string|null;
  /** Account/disclosure authority generation. Ordinary navigation does not retire it. */
  generation:number;
  organization?:OrganizationProjection;
}
export interface TerminalResult { lines:string[]; kind:'success'|'warning'|'error'|'info'; command:string; }
export interface WorkbenchPort {
  getSnapshot():WorkbenchSnapshot;
  subscribe(listener:()=>void):()=>void;
  initialize():Promise<void>;
  selectConversation(id:string):Promise<void>;
  setComposer(conversation:string,text:string,quote?:Readonly<QuoteProjection>,expectedRevision?:number,expectedGeneration?:number):void;
  rememberViewport(conversation:string,scrollTop:number,atBottom:boolean,expectedGeneration?:number):void;
  saveDraft(text:string):Promise<void>;
  sendMessage(text:string,quote?:MessageProjection['quote']):Promise<void>;
  reconcile(id:string):Promise<void>;
  setHoldSend(value:boolean):void;
  fastForwardSend():void;
  executeCommand(command:string,context:{ssh:boolean;metadataOnly:boolean}):Promise<TerminalResult>;
  clearNotice():void;
  clearTraces():void;
  advance():void;
  dispose():void;
}
