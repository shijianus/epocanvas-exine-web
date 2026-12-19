import type { ConversationProjection, MessageProjection } from '../../shared/core-ports/workbench-port';
import { DEMO_HANDLES } from '../../adapters/testing/mock-core';
/** Explicit synthetic fixtures. Never loaded by a qualified production owner. */
export const seedConversations:ConversationProjection[]=[
  {id:'sovereign',handle:DEMO_HANDLES.conversations.sovereign,name:'Maya Chen',subtitle:'Independent 1:1 Sovereign conversation',kind:'sovereign',initials:'MC',hue:'sage',unread:2,preview:'A quieter place for a good conversation.',time:'10:42'},
  {id:'encrypted',handle:DEMO_HANDLES.conversations.encrypted,name:'product-design',subtitle:'Design collective / Studio / E2EE channel',kind:'group-e2ee',initials:'PD',hue:'blue',unread:3,preview:'The next chapter starts here.',time:'10:38'},
  {id:'public',handle:DEMO_HANDLES.conversations.public,name:'community-lounge',subtitle:'Design collective / Commons / Semi-public',kind:'semi-public',initials:'CL',hue:'amber',unread:0,preview:'A shared space. A different privacy boundary.',time:'09:56'},
];
export const seedMessages:MessageProjection[]=[
  {id:'m1',conversation:'sovereign',author:'Maya Chen',initials:'MC',text:'A quieter place for a good conversation.\nWelcome to our little corner of EpoCanvas.',time:'10:38',own:false},
  {id:'m2',conversation:'sovereign',author:'You',initials:'AL',text:'I like that the details are here when I need them — and out of the way when I don’t.',time:'10:40',own:true,state:'send.source-admitted'},
  {id:'m3',conversation:'sovereign',author:'Maya Chen',initials:'MC',text:'Exactly. A saved draft, an accepted send, and a read message all mean different things. They should look different, too.',time:'10:41',own:false},
  {id:'m4',conversation:'sovereign',author:'Maya Chen',initials:'MC',text:'Here’s the field note for our next conversation.',time:'10:42',own:false,attachment:true},
  {id:'e1',conversation:'encrypted',author:'Noah Park',initials:'NP',text:'Welcome to product-design. This channel has its own E2EE membership. A Space link is navigation, not permission.',time:'10:36',own:false},
  {id:'e2',conversation:'encrypted',author:'Maya Chen',initials:'MC',text:'Let’s make every status specific, calm, and understandable.',time:'10:38',own:false},
  {id:'p1',conversation:'public',author:'Community team',initials:'CT',text:'This is a server-readable, semi-public channel. Please read and acknowledge the disclosure before participating.',time:'09:56',own:false},
];

