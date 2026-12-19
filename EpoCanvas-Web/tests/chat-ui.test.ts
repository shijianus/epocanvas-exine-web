import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect, vi } from 'vitest';
import { ChatView, ReadOnlyQuoteCard, immutableQuote, suppressComposerEnter, formatUiError, isComposerSubmitKey, shouldFollowLatest, type ChatProps } from '../products/web/src/features/chat/ChatView';
import { SyntheticOwnerAdapter } from '../adapters/testing/synthetic-owner';
import type { WorkbenchPort, WorkbenchSnapshot, ConversationKind } from '../shared/core-ports/workbench-port';

function fixture(kind:ConversationKind='sovereign') {
  const id=kind==='semi-public'?'public':kind;
  const snapshot:WorkbenchSnapshot={ready:true,connection:'ready',nextRequestId:'2',outstanding:0,selected:id,
    conversations:[{id,handle:'a'.repeat(64),name:'Test conversation',subtitle:'synthetic',kind,initials:'MY',hue:'teal',unread:0,preview:'Preview',time:'10:00'}],
    messages:[{id:'m1',conversation:id,author:'Maya',initials:'MY',text:'Historical quote must stay read-only.',time:'10:00',own:false}],
    drafts:[],composers:[],viewports:[],pendingSends:[],traces:[],notice:'',holdSend:false,lastOperation:null,generation:1};
  const owner=new SyntheticOwnerAdapter();
  const send=vi.fn(async()=>{});
  const port:WorkbenchPort={getSnapshot:()=>snapshot,subscribe:()=>()=>{},initialize:async()=>{},selectConversation:async()=>{},setComposer:()=>{},rememberViewport:()=>{},saveDraft:async()=>{},sendMessage:send,reconcile:async()=>{},setHoldSend:()=>{},fastForwardSend:()=>{},executeCommand:async command=>({command,kind:'info',lines:[]}),clearNotice:()=>{},clearTraces:()=>{},advance:()=>{},dispose:()=>{}};
  const props:ChatProps={port,snapshot,owner,ownerSnapshot:owner.getSnapshot(),locale:'en',onTrust:()=>{},onAttachment:()=>{},onSettings:()=>{},onConsent:()=>{},onBack:()=>{},mobile:false};
  return {owner,port,snapshot,props,send,render:()=>renderToStaticMarkup(createElement(ChatView,{...props,ownerSnapshot:owner.getSnapshot()}))};
}
describe('Chat disclosure and composer structure',()=>{
  it.each([['sovereign','content.sovereign'],['group-e2ee','content.group-e2ee'],['semi-public','content.semi-public']] as const)('%s has its own catalog semantics', (kind,state)=>{
    const html=fixture(kind).render();expect(html).toContain(`data-state="${state}"`);
  });
  it('does not seed the editable textarea with historical content',()=>{
    const f=fixture();const html=f.render();
    expect(html).toContain('Historical quote must stay read-only.');
    expect(html).toMatch(/<textarea[^>]*><\/textarea>/);
    expect(html).not.toMatch(/<textarea[^>]*>[^<]*Historical/);
    expect(f.send).not.toHaveBeenCalled();
  });
  it('takes an immutable quote copy and renders it outside an independent text input',()=>{
    const message={id:'history',author:'Maya',text:'UNIQUE-HISTORY-TEXT'};
    const quote=immutableQuote(message);message.text='changed upstream';
    expect(Object.isFrozen(quote)).toBe(true);expect(quote.text).toBe('UNIQUE-HISTORY-TEXT');
    const html=renderToStaticMarkup(createElement('div',{},createElement(ReadOnlyQuoteCard,{quote,locale:'en',onRemove:()=>{},onJump:()=>{}}),createElement('textarea',{defaultValue:'NEW-USER-TEXT','aria-label':'New message text only'})));
    expect(html).toContain('data-testid="readonly-quote"');
    expect(html).toContain('UNIQUE-HISTORY-TEXT');
    expect(html).toMatch(/<textarea[^>]*>NEW-USER-TEXT<\/textarea>/);
    expect(html).not.toMatch(/<textarea[^>]*>[^<]*UNIQUE-HISTORY-TEXT/);
  });
  it('keeps semipublic input absent before current-channel owner ACK',async()=>{
    const f=fixture('semi-public');expect(f.render()).not.toContain('<textarea');
    await f.owner.dispatch({type:'consent-request',channel:'different-channel'});await f.owner.dispatch({type:'consent-confirm'});
    expect(f.render()).not.toContain('<textarea');
    await f.owner.dispatch({type:'consent-request',channel:'public'});await f.owner.dispatch({type:'consent-confirm'});
    expect(f.render()).toContain('<textarea');
  });
  it('does not render historical plaintext or an editor after vault lock',async()=>{
    const f=fixture();await f.owner.dispatch({type:'session-lock'});
    const html=f.render();expect(html).not.toContain('Historical quote must stay read-only.');expect(html).not.toContain('<textarea');
    expect(html).toContain('Your local session is locked');expect(html).toContain('A local-owner unlock is required');
    expect(html).not.toContain('Test conversation');expect(html).not.toContain('Maya');
  });
  it.each(['unqualified','runtime-blocked'] as const)('blocks composing for release %s without claiming a delivered message',async value=>{
    const f=fixture();await f.owner.dispatch({type:'fault',name:'release',value});
    const html=f.render();expect(html).not.toContain('<textarea');expect(f.send).not.toHaveBeenCalled();
  });
  it('advertises inline search without invoking a browser prompt',()=>{
    const html=fixture().render();expect(html).toContain('aria-controls="chat-search-bar"');expect(html).toContain('aria-expanded="false"');
  });
  it('renders canonical local message time and handles invalid timestamps without crashing the conversation',()=>{
    const f=fixture();f.snapshot.messages[0]!.sentAt=Date.parse('2026-12-13T22:11:15.504Z');
    const originalTZ=process.env.TZ;
    try {
      process.env.TZ='Asia/Taipei';
      const html=f.render();expect(html).toContain('December 14, 2026');expect(html).toContain('aria-label="Maya, 06:11"');
      expect(html).toContain('dateTime="2026-12-13T22:11:15.504Z">06:11</time>');
      f.snapshot.messages[0]!.sentAt=Number.NaN;
      const invalid=f.render();expect(invalid).toContain('Historical quote must stay read-only.');expect(invalid).not.toContain('dateTime=');
    } finally {if(originalTZ===undefined)delete process.env.TZ;else process.env.TZ=originalTZ;}
  });
  it('retains an explicit mobile reply button so swipe is never the sole path',()=>{
    const f=fixture();const html=renderToStaticMarkup(createElement(ChatView,{...f.props,mobile:true}));
    expect(html).toContain('Reply · or swipe right');expect(html).toContain('aria-label="Reply to Maya"');
  });
});
describe('IME Enter send guard',()=>{
  const ordinary={compositionActive:false,isComposing:false,legacyKeyCode:13,repeat:false,keyCycleBlocked:false,lastCompositionEndedAt:1000,now:2000};
  it('permits an intentional ordinary Enter after composition has settled',()=>expect(suppressComposerEnter(ordinary)).toBe(false));
  it.each([
    {compositionActive:true}, {isComposing:true}, {legacyKeyCode:229}, {repeat:true}, {keyCycleBlocked:true}, {now:1050},
  ])('refuses an IME/repeat key cycle %j',override=>expect(suppressComposerEnter({...ordinary,...override})).toBe(true));
});


describe('Typed error presentation without a transport dependency',()=>{
  it('preserves the central limit code alongside human-readable error text',()=>{
    const error=Object.assign(new Error('Draft exceeds the 8192 byte ceiling.'),{code:'V25_IPC_LIMIT'});
    expect(formatUiError(error)).toBe('V25_IPC_LIMIT: Draft exceeds the 8192 byte ceiling.');
  });
  it('does not duplicate a code already present or serialize an opaque error object',()=>{
    expect(formatUiError({code:'V25_IPC_LIMIT',message:'V25_IPC_LIMIT: retained channel'})).toBe('V25_IPC_LIMIT: retained channel');
    expect(formatUiError({code:'V24_ADMISSION_BINDING',message:'Locked'})).toBe('V24_ADMISSION_BINDING: Locked');
    expect(formatUiError('plain refusal')).toBe('plain refusal');
  });
});


describe('Local drafting versus network send availability',()=>{
  it.each(['update-required','update-rejected'] as const)('retains local drafting when release %s blocks sending',async value=>{
    const f=fixture();await f.owner.dispatch({type:'fault',name:'release',value});
    const html=f.render();expect(html).toContain('<textarea');expect(html).toContain('aria-label="Save local draft"');expect(html).toContain('The client release gate blocks new sends.');
    expect(html).toMatch(/class="send-button"[^>]*disabled=""/);
  });
  it('keeps the local editor and history while offline but disables sending',async()=>{
    const f=fixture();await f.owner.dispatch({type:'fault',name:'offline',value:true});
    const html=f.render();expect(html).toContain('<textarea');expect(html).toContain('Historical quote must stay read-only.');
    expect(html).toContain('Offline · keep editing');expect(html).toMatch(/class="send-button"[^>]*disabled=""/);
  });
  it('retains the editor and names the transport problem after a TLS failure',async()=>{
    const f=fixture();await f.owner.dispatch({type:'fault',name:'tls',value:'failed'});
    const html=f.render();expect(html).toContain('<textarea');expect(html).toContain('TLS verification failed · local drafts remain available');
  });
  it('can render a future qualified native semantic snapshot without a demo session status',()=>{
    const f=fixture();const snapshot=f.owner.getSnapshot();
    const nativeSnapshot={...snapshot,mode:'qualified-native-owner' as const,faults:{...snapshot.faults,release:'installation-verified' as const}};
    const html=renderToStaticMarkup(createElement(ChatView,{...f.props,ownerSnapshot:nativeSnapshot}));
    expect(html).toContain('<textarea');expect(html).not.toContain('The client release gate blocks new sends.');
  });
});


describe('Product UI V2 chat presentation',()=>{
  it.each([
    ['unqualified','This client build is unqualified','this demo cannot grant itself qualification',true],
    ['runtime-blocked','Runtime integrity is blocked','The client release owner has blocked runtime integrity',true],
    ['unqualified','This client build is unqualified','this demo cannot grant itself qualification',false],
    ['runtime-blocked','Runtime integrity is blocked','The client release owner has blocked runtime integrity',false],
  ] as const)('names %s and offers trust review without private content (case %#)',async(value,title,reason,redacted)=>{
    const f=fixture();f.snapshot.composers=[{conversation:'sovereign',text:'PRIVATE TRANSIENT CONTENT',revision:1}];
    if(redacted)f.snapshot.conversations=[];
    await f.owner.dispatch({type:'fault',name:'release',value});
    const html=f.render();expect(html).toContain(title);expect(html).toContain(reason);
    expect(html).toContain('Review trust details');expect(html).not.toContain('<textarea');
    for(const privateText of ['Test conversation','Historical quote must stay read-only.','PRIVATE TRANSIENT CONTENT','Maya'])expect(html).not.toContain(privateText);
    expect(f.send).not.toHaveBeenCalled();
  });
  it('keeps an actual empty authorized projection separate from a release restriction',()=>{
    const f=fixture();f.snapshot.conversations=[];
    const html=f.render();expect(html).toContain('No conversation is available');
    expect(html).toContain('This conversation is not available to the current account.');
    expect(html).toContain('Choose a conversation');
    expect(html).not.toContain('Review trust details');expect(html).not.toContain('unqualified');
    expect(html).not.toContain('Historical quote must stay read-only.');
  });
  it('omits the decorative conversation intro from an existing message timeline',()=>{
    const html=fixture().render();expect(html).not.toContain('class="conversation-intro"');
    expect(html).toContain('data-state="content.sovereign"');expect(html).toContain('Historical quote must stay read-only.');
  });
  it('renders a retained transient composition without claiming a persisted draft',()=>{
    const f=fixture();f.snapshot.composers=[{conversation:'sovereign',text:'未傳送的多行文字\n第二行',revision:1}];
    const html=f.render();expect(html).toContain('未傳送的多行文字');expect(html).toContain('Draft · kept in this session');
    expect(html).not.toContain('Saved draft · not sent');
  });
  it('keeps server-readable privacy text visible beside its consent gate',()=>{
    const html=fixture('semi-public').render();expect(html).toContain('The server can read messages in this channel. It is not E2EE.');expect(html).not.toContain('<textarea');
  });
  it('does not offer a silent reconcile button while an original handle is unavailable',()=>{
    const f=fixture();f.snapshot.messages=[{...f.snapshot.messages[0]!,state:'send.uncertain',operationId:'synthetic-original'}];
    const html=f.render();expect(html).toContain('Waiting for the original operation reference; do not send again.');expect(html).not.toContain('Check original operation');
  });
  it('supports explicit modifier-Enter preference without turning ordinary Enter into a send',()=>{
    const plain={key:'Enter',shiftKey:false,ctrlKey:false,metaKey:false};
    expect(isComposerSubmitKey(plain,'enter')).toBe(true);expect(isComposerSubmitKey(plain,'mod-enter')).toBe(false);
    expect(isComposerSubmitKey({...plain,ctrlKey:true},'mod-enter')).toBe(true);expect(isComposerSubmitKey({...plain,metaKey:true},'mod-enter')).toBe(true);
    expect(isComposerSubmitKey({...plain,ctrlKey:true,shiftKey:true},'mod-enter')).toBe(false);
    // The same IME gate is evaluated after either submit-key choice.
    expect(suppressComposerEnter({compositionActive:true,isComposing:true,legacyKeyCode:229,repeat:false,keyCycleBlocked:true,lastCompositionEndedAt:0,now:1000})).toBe(true);
  });
  it('follows deliberate local sends or a bottom viewport, not remote content over history',()=>{
    expect(shouldFollowLatest(false,false)).toBe(false);expect(shouldFollowLatest(true,false)).toBe(true);expect(shouldFollowLatest(false,true)).toBe(true);
  });
});
