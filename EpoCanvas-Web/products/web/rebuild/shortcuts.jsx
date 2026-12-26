import React from 'react';
import {u,s,p,get,client,pref,menu,settings,profile,go,L,I,B,toast,error} from './ui';
import {delivery} from './delivery';
import {canSee} from './port';

export const channelIcons={text:'channel',voice:'headset',forum:'messages-square',notice:'megaphone',event:'calendar',media:'images',show:'gallery-horizontal'};
export const channelNames={text:'文字頻道|Text channel',voice:'音視頻道|Voice & video',forum:'論壇頻道|Forum',notice:'公告頻道|Announcements',event:'活動頻道|Events'};
export const divider=['','',null,'separator'];
export async function setMute(a,minutes) {
  // Mute is an overlay. Keep the underlying all/mentions/inherit preference
  // intact so both a deadline and an explicit unmute resume that preference.
  const others=(p.muted||[]).filter(id=>id!==a.id);
  const change={
    ['muteUntil:'+a.id]:minutes>0?Date.now()+minutes*60000:0,
    muted:minutes===-1?[...others,a.id]:others,
  };
  await pref(change);
}
export const muteItems=a=>[
  ...[15,60,180,480,1440].map(n=>['clock',n===15?'15 分鐘|15 minutes':n===1440?'24 小時|24 hours':n/60+' 小時|'+n/60+' hours',()=>setMute(a,n)]),
  ['bell-off','直到我重新開啟|Until I turn it back on',()=>setMute(a,-1)],
  divider,
  ['bell','恢復原通知設定|Restore notification preference',()=>setMute(a,0)],
];
export const notificationItems=a=>[
  ...[['all','所有訊息|All messages'],['mentions','僅提及我|Mentions only'],['none','不通知|Nothing']].map(([v,l])=>[
    delivery(p,s.me,a).mode===v?'check':'bell',l,()=>pref({['notice:'+a.id]:v,['muteUntil:'+a.id]:0,muted:(p.muted||[]).filter(id=>id!==a.id)})
  ]),
  divider,['settings','完整通知設定|Notification settings',()=>settings(a.id,'notice')],
];
async function copyLink(a) {
  const url=new URL(location.href);url.hash='open='+encodeURIComponent(a.id);
  try{await navigator.clipboard.writeText(url.href);toast('已複製連結|Link copied');}catch{toast('瀏覽器未允許複製|Clipboard is unavailable');}
}
function readObject(a) {
  try{
    for(const target of a.kind==='group'?s.list.filter(x=>x.group===a.id):[a])
      client.markViewed?.(target.id,target.messages.filter(m=>m.unreadHere && canSee(m,s.me)).map(m=>m.id));
  }catch(e){error(e);}
}
export function objectItems(a,{archive=true}={}) {
  const pinned=(p.pins||[]).includes(a.id);
  return [
    ['check','標記為已讀|Mark as read',()=>readObject(a)],
    ['pin',pinned?'取消清單置頂|Unpin from list':'置頂至清單|Pin to list',()=>pref({pins:pinned?p.pins.filter(id=>id!==a.id):[...(p.pins||[]),a.id]})],
    a.kind!=='group'&&['link','複製對話連結|Copy conversation link',()=>copyLink(a)],
    divider,
    ['bell-off',delivery(p,s.me,a).mode==='none'?'靜音中|Muted':'靜音|Mute',null,false,muteItems(a)],
    ['bell','通知範圍|Notification level',null,false,notificationItems(a)],
    divider,
    ['info','查看資料|View details',()=>a.kind==='group'?settings(a.id,'info'):profile(a.id)],
    ['settings','設定|Settings',()=>settings(a.id)],
    a.kind!=='chat'&&['users-round','成員與權限|Members & permissions',()=>settings(a.id,'members')],
    archive&&!a.group&&['archive',(p.archived||[]).includes(a.id)?'移回清單|Unarchive':'封存對話|Archive',()=>pref({archived:(p.archived||[]).includes(a.id)?p.archived.filter(id=>id!==a.id):[...(p.archived||[]),a.id]})],
  ].filter(Boolean);
}
export function HeaderContext({a}) {
  const visible=a.messages.filter(m=>canSee(m,s.me));
  const pinned=visible.filter(m=>m.pin);
  const last=pinned.at(-1);
  const shared=visible.filter(m=>m.url||m.type==='link').length;
  const detail=!shared && a.kind==='channel';
  const label=detail ? channelNames[a.layout]||'頻道資料|Channel details' : '共享內容|Shared content';
  const open=()=>last?go(a.id,last.id):detail?profile(a.id):settings(a.id,'shared');
  return <nav className="headerContext" aria-label={L('對話快捷|Conversation shortcuts')}>
    <button className={last?'contextPin':''} onClick={open} title={last?.text||L(detail?'查看頻道資料|View channel details':label)}>
      <I n={last?'pin':detail?channelIcons[a.layout]||'info':'images'} z={16}/>
      <span className="cut">{last ? last.text||L('置頂訊息|Pinned message') : L(label)}</span>
      {(last||shared>0)&&<small>{last?pinned.length:shared}</small>}
    </button>
    <button className="contextNotice" onClick={e=>menu(e,[['bell-off','靜音|Mute',null,false,muteItems(a)],['bell','通知範圍|Notification level',null,false,notificationItems(a)]])} title={L('快捷通知設定|Quick notification settings')}>
      <I n={delivery(p,s.me,a).mode==='none'?'bell-off':'bell'} z={16}/>
      <span>{L(delivery(p,s.me,a).mode==='none'?'靜音中|Muted':'通知|Notify')}</span>
    </button>
  </nav>;
}
