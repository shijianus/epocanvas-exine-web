import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { u, s, p, set, get, who, L, B, I, Avatar, submit, error, stamp, go, toast } from './ui';
import { Reading } from "./reading";
import { WaitingMessages, JobState, Composer, media, useViewed, composerKeyAction } from './messages';
import { call, stop, Stage, Timeline } from './calls';
import { channelKind } from './channel-model';
import clip from './art/sample.webm?url';
import './channel-types.css';

export const channelLabels = {
  text:'文字頻道|Text channel', voice:'音視頻道|Voice & video channel',
  forum:'論壇頻道|Forum channel', notice:'公告頻道|Announcement channel', event:'活動頻道|Event channel',
};
const modes = {text:'文字聊天|Text chat',voice:'語音交流|Voice chat',video:'視訊見面|Video chat',watch:'一起觀看|Watch together'};
const modeIcon = {text:'message-square',voice:'headphones',video:'video',watch:'film'};
const date = value => new Intl.DateTimeFormat(p.lang === 'en' ? 'en-GB' : 'zh-TW',{month:'numeric',day:'numeric',timeZone:'Asia/Taipei'}).format(value);
const clock = value => new Intl.DateTimeFormat(p.lang === 'en' ? 'en-GB' : 'zh-TW',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Taipei'}).format(value);
const publicMember = person => {
  const member=who(person), card=get(u.current)?.memberCards?.find(x=>x.id===person);
  return member?.name && member.name!==person ? member : card || {kind:'chat',name:L('成員|Member')};
};
function useAction(a) {
  const [busy, setBusy] = useState(false);
  const run = async (data, after, version) => {
    if (busy) return;
    setBusy(true);
    try {
      await submit('channelAction',data,a.id,version);
      after?.();
    } catch (e) { error(e); }
    finally { setBusy(false); }
  };
  return [run,busy];
}
function useDraft(a, name, initial) {
  const key = `epo:channel-draft:${s.me}:${a.id}:${name}`;
  const read = () => { try { return JSON.parse(localStorage.getItem(key) || 'null') ?? initial; } catch { return initial; } };
  const [state, setState] = useState(() => ({key,value:read()}));
  const value = state.key === key ? state.value : read();
  useEffect(() => {
    if(state.key !== key) {setState({key,value:read()});return;}
    try { localStorage.setItem(key,JSON.stringify(state.value)); } catch { toast('草稿無法儲存，請檢查空間|Draft storage unavailable. Check storage'); }
  },[key,state]);
  const update = value => setState({key,value});
  const clear = () => { setState({key,value:initial}); localStorage.removeItem(key); };
  return [value,update,clear];
}
function Heading({icon,title,sub,children}) {
  return <div className="channelHeading"><span className="channelMark"><I n={icon} z={24}/></span><div><h2>{L(title)}</h2>{sub && <p>{L(sub)}</p>}</div><div className="channelHeadingActions">{children}</div></div>;
}
function Empty({icon='messages-square',title,children}) {
  return <div className="channelEmpty"><I n={icon} z={28}/><b>{L(title)}</b>{children && <p>{L(children)}</p>}</div>;
}
function FaceLine({actor,when,children}) {
  return <div className="channelAuthor"><Avatar a={publicMember(actor)} size={30} hidePresence/><b>{publicMember(actor).name}</b><time dateTime={new Date(when).toISOString()}>{stamp(when)}</time>{children}</div>;
}
function ChatRows({messages,empty}) {
  const ref = useRef(null);
  useEffect(() => { const node=ref.current; if (node) node.scrollTop=node.scrollHeight; },[messages.length]);
  return <div className="channelTranscript" ref={ref} role="log" aria-label={L('場次聊天|Session chat')}>
    {!messages.length && <Empty title={empty || '開始這次的對話|Start this conversation'}/>} 
    {messages.map((m,index)=><React.Fragment key={m.id}>
      {(index===0 || new Date(messages[index-1].time).toLocaleDateString('en-CA',{timeZone:'Asia/Taipei'})!==new Date(m.time).toLocaleDateString('en-CA',{timeZone:'Asia/Taipei'}))&&<h2 className="channelChatDate">{date(m.time)}</h2>}
      <div className={'channelChatLine '+(m.sender===s.me?'mine':'')}>
      <Avatar a={publicMember(m.sender)} size={30} hidePresence/>
      <div><div className="channelChatMeta"><b>{publicMember(m.sender).name}</b><time title={stamp(m.time)}>{clock(m.time)}</time></div><p>{m.text}</p></div>
    </div></React.Fragment>)}
  </div>;
}
function InlineMessage({a,id,action='room.send',disabled=false,placeholder='輸入訊息|Message',kind,parent,reply}) {
  const [text,setText,clear]=useDraft(a,`${action}:${id}:${kind || ''}:${parent || ''}`,'');
  const [run,busy]=useAction(a),[expanded,expand]=useState(false),[canExpand,allow]=useState(false);
  const ref=useRef(null),panel=useRef(null),wasExpanded=useRef(false),compositionEnd=useRef(0);
  const enterNewline=p['newline:'+a.id]??p.newline??false;
  const resize=open=>{expand(open);set({composerExpanded:open,menu:null});};
  useLayoutEffect(()=>{
    const fit=()=>{
      const node=ref.current;
      if(!node) return;
      node.style.height='auto';
      const cap=expanded?Math.max(100,window.innerHeight-200):Math.max(44,window.innerHeight/3-62);
      if(!expanded)allow(!!text && node.scrollHeight>window.innerHeight/3);
      const height=Math.min(Math.max(44,node.scrollHeight),cap);
      node.style.height=height+'px';node.style.overflowY=node.scrollHeight>height?'auto':'hidden';
    };
    fit();window.addEventListener('resize',fit);
    return ()=>window.removeEventListener('resize',fit);
  },[text,expanded]);
  useEffect(()=>{

    const focusFrame=(expanded||wasExpanded.current) ? requestAnimationFrame(()=>ref.current?.focus()) : null;
    wasExpanded.current=expanded;
    return ()=>{if(focusFrame!==null)cancelAnimationFrame(focusFrame);};
  },[expanded]);
  useEffect(()=>()=>{u.composerExpanded=false;},[]);
  const send=()=>{if(text.trim()&&!disabled&&!busy)run({action,id,text,...(kind&&{kind}),...(parent&&{parent}),...(reply&&{reply})},()=>{clear();if(expanded)resize(false);});};
  const key=e=>{
    if(e.key==='Escape'&&expanded){e.preventDefault();e.stopPropagation();resize(false);return;}
    const result=composerKeyAction(e,enterNewline,Date.now()-compositionEnd.current<180);
    if(result==='native')return;e.preventDefault();
    if(result==='send')send();
    else if(result==='newline'){
      const input=e.currentTarget,at=input.selectionStart,end=input.selectionEnd;
      setText(text.slice(0,at)+'\n'+text.slice(end));
      requestAnimationFrame(()=>{input.selectionStart=input.selectionEnd=at+1;});
    }
  };
  const form=<form className={'channelInlineMessage'+(expanded?' expanded':'')} onSubmit={e=>{e.preventDefault();send();}}>
    {expanded&&<header><h2>{L('編寫訊息|Compose message')}</h2><B n="x" l="收起編輯|Close editor" on={()=>resize(false)}/></header>}
    <div className="channelEditorField"><textarea ref={ref} rows={1} aria-label={L(placeholder)} placeholder={L(placeholder)} value={text} maxLength={kind==='boost'?160:6000} onKeyDown={key} onCompositionEnd={()=>{compositionEnd.current=Date.now();}} onChange={e=>setText(e.target.value)} disabled={disabled||busy}/>{expanded&&<Reading text={text}/>}{!expanded&&canExpand&&<B n="expand" c="channelEditorExpand" l="放大編輯|Expand editor" on={()=>resize(true)}/>}</div>
    <footer><small>{kind==='boost'?`${text.length}/160`:L(enterNewline?'Ctrl+Enter 傳送 · Enter 換行|Ctrl+Enter to send · Enter for a new line':'Enter 傳送 · Ctrl+Enter 換行|Enter to send · Ctrl+Enter for a new line')}{expanded&&' · TEST ONLY'}</small><button className="primary" disabled={disabled||busy||!text.trim()}>{busy?L('傳送中…|Sending…'):L('傳送|Send')}</button></footer>
  </form>;
  return expanded?<div ref={panel} className="channelExpandedEditor">{form}</div>:form;
}
function Attachment({a,item}) {
  return <button className="channelFile" onClick={()=>media(item,a.id)}><I n={item.type==='photo'?'image':'file'} z={24}/><span><b>{item.text}</b><small>{L('點擊預覽|Click to preview')}</small></span><I n="arrow-right"/></button>;
}
function ForumChannel({a}) {
  const view=a.channelView;
  const viewed=useRef(null);
  useViewed(viewed,a.messages);
  const [query,find]=useState(''),[tag,filter]=useState(''),[status,setStatus]=useState('open');
  const [selected,select]=useState(()=>view.posts.some(x=>x.id===u.anchor)?u.anchor:''),[writing,write]=useState(false),[replyKind,setReplyKind]=useState('subgesture'),[parent,setParent]=useState('');
  const [draft,change,clear]=useDraft(a,'gesture',{title:'',body:'',tags:''});
  const [run,busy]=useAction(a);
  const listPosition=useRef(0);
  useLayoutEffect(()=>{
    if(viewed.current) viewed.current.scrollTop=selected ? 0 : listPosition.current;
  },[selected]);
  const post=view.posts.find(x=>x.id===selected);
  const tags=[...new Set(view.posts.flatMap(x=>x.tags))];
  const posts=view.posts.filter(x=>(status==='all'||x.closed===(status==='closed'))&&(!tag||x.tags.includes(tag))&&(!query||`${x.title} ${x.body} ${x.tags.join(' ')}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()))).sort((a,b)=>b.time-a.time);
  const replyTo = (kind, parent='') => {setReplyKind(kind);setParent(parent);requestAnimationFrame(()=>{const input=viewed.current?.querySelector('.channelInlineMessage textarea');input?.focus({preventScroll:true});input?.scrollIntoView({block:'center'});});};
  return <section className="channelSurface" ref={viewed} aria-label={L(channelLabels.forum)}>
    <Heading icon="messages-square" title="話題廣場|Discussion board" >
      <button className="primary" disabled={!a.canWrite} onClick={()=>{write(!writing);select('');}}><I n={writing?'x':'plus'}/>{L(writing?'收起草稿|Hide draft':'發佈 Gesture|New Gesture')}</button>
    </Heading>
    {writing && <form className="channelForm" onSubmit={e=>{e.preventDefault();run({action:'post.create',title:draft.title,body:draft.body,tags:draft.tags.split(/[,，]/).map(t=>t.trim()).filter(Boolean)},()=>{clear();write(false);});}}>
      <div className="channelFormHead"><h3>{L('新的 Gesture|New Gesture')}</h3><small>{L('草稿保留在此裝置|Draft saved on this device')}</small></div>
      <label>{L('標題|Title')}<input autoFocus maxLength={120} required value={draft.title} onChange={e=>change({...draft,title:e.target.value})}/></label>
      <label>{L('內容|Body')}<textarea rows={5} maxLength={12000} required value={draft.body} onChange={e=>change({...draft,body:e.target.value})}/></label>
      <label>{L('標籤，以逗號分隔|Tags, separated by commas')}<input maxLength={120} value={draft.tags} onChange={e=>change({...draft,tags:e.target.value})} placeholder={L('攝影、討論、提問|Photography, discussion, question')}/></label>
      <div className="channelFormActions"><button type="button" className="action" onClick={()=>write(false)}>{L('保留草稿|Keep draft')}</button><button className="primary" disabled={busy||!a.canWrite||!draft.title.trim()||!draft.body.trim()}>{L('發佈|Publish')}</button></div>
    </form>}
    {!post ? <>
      <div className="channelFilters"><label className="channelSearch"><I n="search"/><input aria-label={L('搜尋 Gesture|Search Gestures')} placeholder={L('搜尋話題、內容或標籤|Search topics, content or tags')} value={query} onChange={e=>find(e.target.value)}/></label><select aria-label={L('話題狀態|Topic status')} value={status} onChange={e=>setStatus(e.target.value)}><option value="open">{L('開放討論|Open')}</option><option value="closed">{L('已結束|Closed')}</option><option value="all">{L('全部|All')}</option></select></div>
      <div className="channelTags"><button className={!tag?'active':''} onClick={()=>filter('')}>{L('全部標籤|All tags')}</button>{tags.map(t=><button className={tag===t?'active':''} key={t} onClick={()=>filter(tag===t?'':t)}>{t}</button>)}</div>
      <div className="gestureList">{posts.map(x=><button className="gestureRow" id={x.id} key={x.id} onClick={()=>{listPosition.current=viewed.current.scrollTop;select(x.id);write(false);setParent('');setReplyKind('subgesture');}}>
        <Avatar a={publicMember(x.author)} hidePresence size={42}/>
        <div className="gestureSummary"><div className="channelTags">{x.tags.map(t=><span key={t}>{t}</span>)}{x.closed && <span>{L('已結束|Closed')}</span>}</div><h3>{x.title}</h3><p>{x.body}</p><div className="gestureFoot"><span>{publicMember(x.author).name}</span><time>{date(x.time)}</time>{!!x.replies.filter(r=>r.kind==='boost').length&&<span>{x.replies.filter(r=>r.kind==='boost').length} Boost</span>}{x.media && <span><I n="file" z={14}/>{L('附有檔案|Attachment')}</span>}</div></div><span className="postStats"><I n="messages-square" z={16}/>{x.replies.filter(r=>r.kind==='subgesture').length}</span>
      </button>)}</div>
      {!posts.length && <Empty title="沒有符合的話題|No matching topics">嘗試其他關鍵字或發佈新的 Gesture。|Try another keyword or create a Gesture.</Empty>}
    </> : <div className="gestureThread">
      <button className="action" onClick={()=>select('')}><I n="arrow-left"/>{L('所有話題|All topics')}</button>
      <header className="topicHead"><h2>{post.title}</h2>
        <span>{post.replies.length} {L('則回應|responses')}</span></header>
        <article className="gestureArticle floor" id={post.id}><FaceLine actor={post.author} when={post.time}><strong>{L('主樓|Original post')} · #1</strong></FaceLine><div className="channelTags">{post.tags.map(t=><span key={t}>{t}</span>)}</div><p className="channelBody">{post.body}</p>{post.media&&<Attachment a={a} item={a.messages.find(m=>m.id===post.id)||{id:post.id,...post.media}}/>}
        <div className="channelFormActions"><button className="action" disabled={post.closed||!a.canWrite} onClick={()=>replyTo('subgesture')}>{L('回覆 SubGesture|Reply with SubGesture')}</button><button className="action" disabled={post.closed||!a.canWrite} onClick={()=>replyTo('boost')}>{L('短回覆 Boost|Quick Boost')}</button>{(post.author===s.me||view.canManage)&&<button className="action" disabled={busy} onClick={()=>run({action:'post.close',id:post.id,closed:!post.closed})}>{L(post.closed?'重新開放|Reopen':'結束討論|Close discussion')}</button>}</div>
      <div className="boostReplies rootBoosts">{post.replies.filter(r=>r.kind==='boost'&&!r.parent).map(boost=><div className="boostEntry" key={boost.id}><Avatar a={publicMember(boost.sender)} size={22} hidePresence/><div><b>{publicMember(boost.sender).name}</b> <small>Boost · {clock(boost.time)}</small><p>{boost.text}</p></div></div>)}</div>
      </article>
      <h3 className="channelSectionTitle">{L('討論|Discussion')} <small>{post.replies.length}</small></h3>
      {post.replies.filter(r=>r.kind==='subgesture').map((reply,i)=><article className="subGesture floor" key={reply.id}><FaceLine actor={reply.sender} when={reply.time}><strong>#{i+2}</strong></FaceLine><p className="channelBody">{reply.text}</p><button className="action" disabled={post.closed||!a.canWrite} onClick={()=>replyTo('boost',reply.id)}>{L('短回覆|Quick reply')} · Boost</button><div className="boostReplies">{post.replies.filter(r=>r.parent===reply.id).map(boost=><div className="boostEntry" key={boost.id}><Avatar a={publicMember(boost.sender)} size={22} hidePresence/><div><b>{publicMember(boost.sender).name}</b> <small>Boost · {clock(boost.time)}</small><p>{boost.text}</p></div></div>)}</div></article>)}

      {post.closed?<p className="channelStatus">{L('此話題已結束，內容仍可閱讀。|This discussion is closed and remains readable.')}</p>:<div className="channelReplyBox"><div className="channelTabs"><button className={replyKind==='subgesture'?'active':''} onClick={()=>replyTo('subgesture')}>SubGesture</button><button className={replyKind==='boost'?'active':''} onClick={()=>replyTo('boost')}>Boost · 160</button></div>{parent&&<p className="channelReplyHint">{L('回覆|Replying to')} {publicMember(post.replies.find(r=>r.id===parent)?.sender).name}<B n="x" l="取消引用|Cancel reply" on={()=>setParent('')}/></p>}<InlineMessage key={`${post.id}:${replyKind}:${parent}`} a={a} id={post.id} action="post.reply" kind={replyKind} parent={parent} disabled={!a.canWrite} placeholder={replyKind==='boost'?'寫一則簡短 Boost|Write a short Boost':'寫一則 SubGesture|Write a SubGesture'}/></div>}
    </div>}
  </section>;
}
function SharedWatch({a,room}) {
  const video=useRef(null), applying=useRef(false), timer=useRef(null), syncTimer=useRef(null), latest=useRef(room), [blocked,block]=useState(false);
  latest.current=room;
  const sync=()=>{
    const node=video.current,state=latest.current.playback;
    if(!node||!state) return;
    clearTimeout(syncTimer.current);
    applying.current=true;
    const position=state.position+(state.playing?Math.max(0,Date.now()-state.updated)/1000:0);
    if(Number.isFinite(node.duration)&&Math.abs(node.currentTime-position)>.7) node.currentTime=Math.min(position,node.duration);
    if(state.playing) node.play().then(()=>block(false)).catch(()=>block(true));
    else node.pause();
    syncTimer.current=setTimeout(()=>{applying.current=false;},350);
  };
  useEffect(sync,[room.playback?.updated]);
  useEffect(()=>()=>{clearTimeout(timer.current);clearTimeout(syncTimer.current);},[]);
  const update=()=>{
    const node=video.current;
    if(!node||applying.current||!a.channelView.canControlPlayback) return;
    clearTimeout(timer.current);
    timer.current=setTimeout(()=>{
      if(!get(a.id)?.channelView?.rooms.some(r=>r.id===room.id&&r.current.includes(s.me))) return;
      submit('channelAction',{action:'room.playback',id:room.id,playing:!node.paused,position:node.currentTime},a.id).catch(error);
    },120);
  };
  return <div className="channelWatch"><video ref={video} controls={a.channelView.canControlPlayback} playsInline muted src={clip} onLoadedMetadata={sync} onPlay={update} onPause={update} onSeeked={update} onEnded={update} aria-label={L('一起觀看河濱片段|Watch the riverside clip together')}/><p>{L('已提供的靜音片段 · 播放、暫停與進度會與本場成員同步|Provided silent clip · Playback, pause and seeking sync with this session')}{room.playback&&' · '+publicMember(room.playback.by).name}</p>{blocked&&<button className="action" onClick={()=>video.current?.play().then(()=>block(false))}>{L('點擊開始同步播放|Click to start synchronized playback')}</button>}</div>;
}
function RoomSession({a,room,back}) {
  const [run,busy]=useAction(a),[invite,choose]=useState('');
  const activeCall=u.call?.id===a.id && u.call?.session===room.id;
  const participant=room.current.includes(s.me), owner=room.owner===s.me;
  const available=a.members.filter(person=>(!a.memberCards||a.memberCards.some(member=>member.id===person))&&!room.current.includes(person)&&!room.invited.includes(person));
  const leave = end => run({action:end?'room.end':'room.leave',id:room.id},()=>{if(activeCall)stop(end?'end':'leave');back();});
  return <div className="channelRoomSession"><div className="channelSessionTop"><button className="action" onClick={back}><I n="arrow-left"/>{L('返回列表|Back to list')}</button><span className="channelLive"><span/>{L(modes[room.mode])}</span><div className="channelSessionActions">{participant&&<button className="action" disabled={busy} onClick={()=>leave(false)}>{L('離開房間|Leave room')}</button>}{(room.event?(a.channelView.canManageEvents||(owner&&a.channelView.canCreateEvents)):(owner||a.channelView.canManage))&&<button className="action danger" disabled={busy} onClick={()=>leave(true)}>{L('結束這一場|End session')}</button>}</div></div>
    <h2>{room.title}</h2><div className="channelPeople">{room.current.map(person=><div key={person}><Avatar a={publicMember(person)} size={42} hidePresence/><span>{publicMember(person).name}</span>{person===room.owner&&<small>{L('主持|Host')}</small>}</div>)}</div>
    {!participant?<div className="channelJoin"><p>{L(room.event?'活動已開始。加入後即可參與這一場。|This event is live. Join to participate.':'只有受邀者能加入這一場。|Only invited members can join this session.')}</p><button className="primary" disabled={busy||(['voice','video'].includes(room.mode)&&!a.channelView.canParticipate)||(!room.event&&!room.invited.includes(s.me))} onClick={()=>run({action:'room.join',id:room.id})}>{L('加入房間|Join room')}</button></div>:<>
      {owner&&available.length>0&&<form className="channelInvite" onSubmit={e=>{e.preventDefault();if(invite)run({action:'room.invite',id:room.id,member:invite},()=>choose(''));}}><label>{L('邀請成員|Invite a member')}<select aria-label={L('邀請成員|Invite a member')} value={invite} onChange={e=>choose(e.target.value)}><option value="">{L('選擇成員|Select a member')}</option>{available.map(person=><option key={person} value={person}>{publicMember(person).name}</option>)}</select></label><button className="action" disabled={!invite||busy}>{L('邀請|Invite')}</button>{!!room.invited.length&&<small>{L('等待加入|Awaiting')} · {room.invited.map(person=>publicMember(person).name).join('、')}</small>}</form>}
      {['voice','video'].includes(room.mode)&&<div className="channelMediaSection">{activeCall?<Stage/>:<div className="channelMediaStart"><I n={modeIcon[room.mode]} z={28}/><div><b>{L('準備好時連接音視訊|Connect audio or video when ready')}</b><p>{L('加入房間不會自動啟用麥克風或攝影機。|Joining a room does not activate your microphone or camera.')}</p></div><button className="primary" onClick={()=>call(a,room.mode==='video','',room.id)}>{L(room.mode==='video'?'連接視訊|Connect video':'連接語音|Connect audio')}</button></div>}</div>}
      {room.mode==='watch'&&<SharedWatch a={a} room={room}/>}
      <Timeline a={a} session={room.id}/>
      <div className="channelSessionChat"><h3>{L('本次對話|This session')}</h3><ChatRows messages={room.messages}/><InlineMessage a={a} id={room.id} disabled={!a.canWrite}/></div>
    </>}
  </div>;
}
function History({a}) {
  const [selected,select]=useState('');
  const history=a.channelView.ownHistory;
  const session=history.find(x=>x.id===selected);
  return <section className="channelHistory"><h3>{L('我的場次記錄|My session history')} <small>{history.length}</small></h3><p>{L('這裡只會留存你曾加入的場次。|Only sessions you joined are kept here.')}</p>{history.length?<div className="channelHistoryList">{history.slice().reverse().map(room=><button key={room.id} onClick={()=>select(selected===room.id?'':room.id)} className={selected===room.id?'active':''}><I n={modeIcon[room.mode]}/><span><b>{room.title}</b><small>{stamp(room.started)} · {room.messages.length} {L('則訊息|messages')}</small></span><I n={selected===room.id?'chevron-down':'chevron-right'}/></button>)}</div>:<p className="channelMuted">{L('參與並結束一場對話後，記錄會出現在這裡。|Your history appears after a session you joined ends.')}</p>}{session&&<><Timeline a={a} session={session.id}/><ChatRows messages={session.messages} empty="這場沒有文字訊息|There were no text messages in this session"/></>}</section>;
}
function VoiceChannel({a}) {
  const view=a.channelView;
  const [selected,select]=useState(''),[browsing,browse]=useState(false),[slot,chooseSlot]=useState(0),[title,setTitle]=useState(''),[mode,setMode]=useState('voice');
  const [run,busy]=useAction(a);
  const joined=view.rooms.find(room=>room.current.includes(s.me));
  const active=!browsing&&(view.rooms.find(room=>room.id===selected)||joined);
  return <section className="channelSurface" aria-label={L(channelLabels.voice)}>
    <Heading icon="headphones" title="會客空間|Gathering rooms" sub="選一間空房、邀請夥伴，開始這一次的對話。|Choose a free room, invite someone, and begin a conversation."><span className="channelCounter">{4-view.rooms.length}/4 {L('可用|available')}</span></Heading>
    {active?<RoomSession a={a} room={active} back={()=>{select('');browse(true);}}/>:<>
      {joined&&<div className="channelOngoing"><span>{L('目前參與|Currently joined')} · <b>{joined.title}</b></span><button className="action" onClick={()=>{select(joined.id);browse(false);}}>{L('回到房間|Return to room')}<I n="arrow-right"/></button></div>}
      <div className="voiceRoomGrid">{[1,2,3,4].map(n=>{
        const room=view.rooms.find(room=>room.slot===n),invited=room?.invited.includes(s.me);
        return <article className={'voiceRoomCard '+(room?'occupied':'free')} key={n}><div className="voiceRoomTop"><span className="voiceRoomNumber">{String(n).padStart(2,'0')}</span><span className={'channelPill '+(invited?'invited':'')}>{L(!room?'可使用|Available':invited?'已受邀|Invited':'使用中|In use')}</span></div><h3>{room?.title||L('開一場對話|Start a conversation')}</h3><p>{room?`${publicMember(room.owner).name} · ${room.current.length} ${L('人參與|participants')}`:L('語音或視訊，這次由你安排。|A voice or video room for this conversation.')}</p><button className={invited||!room?'primary':'action'} disabled={busy||!view.canParticipate||(!room&&!!joined)} onClick={()=>room?(select(room.id),browse(false)):(chooseSlot(n),setTitle(a.name+' · '+n))}>{L(room?invited?'查看邀請|View invitation':'查看房間|View room':'使用這間|Use this room')}</button></article>;
      })}</div>
      {slot>0&&<form className="channelForm" onSubmit={e=>{e.preventDefault();run({action:'room.claim',slot,title,mode},()=>{chooseSlot(0);browse(false);});}}><div className="channelFormHead"><h3>{L('開始新場次|Start a new session')} · {String(slot).padStart(2,'0')}</h3><B n="x" l="取消|Cancel" on={()=>chooseSlot(0)}/></div><label>{L('房間主題|Room topic')}<input maxLength={80} required value={title} onChange={e=>setTitle(e.target.value)}/></label><label>{L('交流方式|Conversation mode')}<select value={mode} onChange={e=>setMode(e.target.value)}><option value="voice">{L(modes.voice)}</option><option value="video">{L(modes.video)}</option></select></label><div className="channelFormActions"><small>{L('結束後歸還空房，記錄只對參與者保留。|The room resets when the session ends. Only participants keep its history.')}</small><button className="primary" disabled={busy||!title.trim()}>{L('開始場次|Start session')}</button></div></form>}
    </>}
    <History a={a}/>
  </section>;
}
function NoticeLink({a}) {
  const [editing,edit]=useState(false);
  const initial=a.channelView.discussionConfig || {enabled:false,target:'',hidden:true};
  const [draft,change]=useDraft(a,'notice-link',{...initial,target:initial.target||''});
  const {enabled,target,hidden}=draft;
  const setEnabled=enabled=>change({...draft,enabled}),setTarget=target=>change({...draft,target}),setHidden=hidden=>change({...draft,hidden});
  const [run,busy]=useAction(a);
  const rooms=s.list.filter(r=>r.id!==a.id&&r.admin===s.me&&(r.kind==='room'||(r.kind==='channel'&&r.layout==='text')));
  return <section className={'noticeLink '+(editing?'editing':'')}><div className="channelFormHead"><div><h3>{L('公告留言|Announcement discussions')}</h3><p>{L('留言與公告連結，原房間的其他內容保持獨立。|Comments link to announcements. Unrelated room history stays separate.')}</p></div><button className="action" onClick={()=>edit(!editing)}>{L(editing?'取消編輯|Cancel edit':'編輯連結|Edit link')}</button></div>{editing&&<form onSubmit={e=>{e.preventDefault();run({action:'notice.link',target:target||undefined,hidden,enabled},()=>edit(false),a.version);}}><div className="noticeLinkFields"><label>{L('是否開放留言|Allow comments')}<select value={enabled?'yes':'no'} onChange={e=>setEnabled(e.target.value==='yes')}><option value="yes">{L('開放|Enabled')}</option><option value="no">{L('關閉|Disabled')}</option></select></label><label>{L('留言存放位置|Discussion destination')}<select disabled={!enabled} value={target} onChange={e=>setTarget(e.target.value)}><option value="">{L('專屬 SubRoom|Dedicated SubRoom')}</option>{rooms.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label><label>{L('房間連結顯示|Destination link')}<select disabled={!enabled} value={hidden?'hidden':'shown'} onChange={e=>setHidden(e.target.value==='hidden')}><option value="hidden">{L('只顯示留言|Show comments only')}</option><option value="shown">{L('顯示房間連結|Show room link')}</option></select></label></div><div className="channelFormActions"><small>{L('儲存後套用到此公告頻道|Changes apply to this announcement channel when saved')}</small><button className="primary" disabled={busy}>{L('儲存|Save')}</button></div></form>}</section>;
}
function NoticeChannel({a}) {
  const [selected,select]=useState(''),[publishing,publish]=useState(false);
  const view=a.channelView;
  const posts=a.messages.filter(m=>!m.recalled&&!m.deleted?.[s.me]);
  const visible=useRef(null);
  useViewed(visible,posts);
  const post=posts.find(m=>m.id===selected);
  const anchor=u.current===a.id?u.anchor:undefined;
  useEffect(()=>{
    if(anchor && posts.some(message=>message.id===anchor)) {
      select(anchor);publish(false);set({anchor:null});
    }
  },[a.id,anchor,posts.length]);
  return <section className="channelSurface noticeSurface" aria-label={L(channelLabels.notice)} ref={visible}>
    <Heading icon="megaphone" title="公告板|Announcements" >{view.canPublish&&a.canWrite&&<button className="primary" onClick={()=>{if(post){select('');publish(true);}else publish(!publishing);}}><I n={publishing&&!post?'x':'plus'}/>{L(publishing&&!post?'收起編輯|Hide editor':'發佈公告|Publish announcement')}</button>}</Heading>
    {view.canManage&&<NoticeLink a={a}/>}
    {publishing&&!post&&view.canPublish&&a.canWrite&&<section className="noticeCompose"><h3>{L('新的公告|New announcement')}</h3><Composer/></section>}
    {post?<div className="noticeDiscussion"><button className="action" onClick={()=>select('')}><I n="arrow-left"/>{L('所有公告|All announcements')}</button><div className="noticeQuote"><I n="megaphone"/><div><b>{L('回覆公告|Replying to announcement')}</b><p>{post.text}</p></div></div>{view.discussionTarget&&<button className="action" onClick={()=>go(view.discussionTarget)}><I n="link"/>{view.discussionLabel}</button>}<ChatRows messages={view.comments.filter(m=>m.announcement?.post===post.id)} empty="還沒有人留言|No comments yet"/>{view.discussionEnabled?<InlineMessage a={a} id={post.id} action="notice.comment" placeholder="在此公告下留言|Comment on this announcement"/>:<p className="channelStatus">{L('目前無法留言。房間或頻道權限可能已變更。|Comments are unavailable. Room or channel permissions may have changed.')}</p>}</div>:<div className="noticePostList"><WaitingMessages room={a}/>{posts.slice().reverse().map((post,i)=><article className="noticePost floor" id={post.id} data-mid={post.id} key={post.id}><FaceLine actor={post.sender} when={post.time}><strong>#{posts.length-i}</strong></FaceLine>{post.type==='text'?<p className="channelBody">{post.text}</p>:<Attachment a={a} item={post}/>}{u.out.filter(o=>o.r===a.id&&o.op===post.id).map(o=><JobState key={o.op} job={o}/>)}<div className="noticePostFoot"><span><I n="megaphone" z={16}/>{L('公告|Announcement')}</span>{view.discussionEnabled&&<button className="action" onClick={()=>select(post.id)}><I n="messages-square"/>{view.comments.filter(c=>c.announcement?.post===post.id).length} {L('則留言|comments')}<I n="chevron-right"/></button>}{post.sender===s.me&&<button className="action" onClick={()=>submit('recall',{id:post.id},a.id).catch(error)}>{L('撤回|Recall')}</button>}</div></article>)}{!posts.length&&<Empty icon="megaphone" title="尚無公告|No announcements yet">具備公告發佈權限的管理員可以在這裡發佈。|Administrators with publishing permission can post here.</Empty>}</div>}
  </section>;
}
function datetimeInput(value) {const d=new Date(value);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}T${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;}
function EventChannel({a}) {
  const view=a.channelView;
  const [writing,write]=useState(false),[selected,select]=useState(''),[browsing,browse]=useState(false),[filter,setFilter]=useState('upcoming'),[editId,setEditId]=useState('');
  const [draft,change,clear]=useDraft(a,'event',{title:'',description:'',when:datetimeInput(Date.now()+3600000),mode:'text',duration:60,immediate:false});
  const [run,busy]=useAction(a);
  const joined=view.rooms.find(room=>room.current.includes(s.me));
  const active=!browsing&&(view.rooms.find(room=>room.id===selected)||joined);
  const events=view.events.filter(ev=>filter==='all'||(filter==='upcoming'?['scheduled','live'].includes(ev.status):ev.attendees.includes(s.me))).sort((a,b)=>a.startsAt-b.startsAt);
  const upcoming=view.events.filter(ev=>ev.status==='scheduled').sort((a,b)=>a.startsAt-b.startsAt)[0];
  const editEvent = ev => {setEditId(ev.id);change({title:ev.title,description:ev.description,when:datetimeInput(ev.startsAt),mode:ev.mode,duration:ev.duration,immediate:false});write(true);};
  const save = e => {e.preventDefault();run({action:editId?'event.edit':'event.create',...(editId&&{id:editId}),title:draft.title,description:draft.description,startsAt:draft.immediate?Date.now():new Date(draft.when).getTime(),mode:draft.mode,duration:Number(draft.duration)},()=>{write(false);setEditId('');clear();});};
  return <section className="channelSurface" aria-label={L(channelLabels.event)}><Heading icon="calendar-days" title="活動日曆|Events calendar" sub={upcoming?`${L('下一場|Next')} · ${date(upcoming.startsAt)} · ${upcoming.title}`:'一起為下一次見面留個時間。|Make time for the next gathering.'}>{view.canCreateEvents&&<button className="primary" onClick={()=>{write(!writing);setEditId('');select('');browse(true);}}><I n={writing?'x':'plus'}/>{L(writing?'收起草稿|Hide draft':'安排活動|Schedule event')}</button>}</Heading>
    {active?<RoomSession a={a} room={active} back={()=>{select('');browse(true);}}/>:<>
      {joined&&<div className="channelOngoing"><span>{L('目前參與|Currently joined')} · <b>{joined.title}</b></span><button className="action" onClick={()=>{select(joined.id);browse(false);}}>{L('回到活動|Return to event')}<I n="arrow-right"/></button></div>}
      {writing&&<form className="channelForm" onSubmit={save}><div className="channelFormHead"><h3>{L(editId?'編輯活動|Edit event':'安排下一場活動|Plan the next event')}</h3><small>{L('草稿保留在此裝置|Draft saved on this device')}</small></div><label>{L('活動名稱|Event title')}<input required maxLength={120} value={draft.title} onChange={e=>change({...draft,title:e.target.value})}/></label><label>{L('活動介紹|Description')}<textarea required rows={3} maxLength={2000} value={draft.description} onChange={e=>change({...draft,description:e.target.value})}/></label><div className="eventFormGrid"><label>{L('開始方式|Start')}<select value={draft.immediate?'now':'later'} onChange={e=>change({...draft,immediate:e.target.value==='now'})}><option value="later">{L('預定時間|Scheduled')}</option><option value="now">{L('立即開始|Start now')}</option></select></label><label>{L('開始時間（此裝置時區）|Start time (device time zone)')}<input type="datetime-local" required disabled={draft.immediate} value={draft.when} onChange={e=>change({...draft,when:e.target.value})}/></label><label>{L('交流方式|Conversation mode')}<select value={draft.mode} onChange={e=>change({...draft,mode:e.target.value})}>{Object.entries(modes).map(([value,label])=><option value={value} key={value}>{L(label)}</option>)}</select></label><label>{L('長度（分鐘）|Duration (minutes)')}<input type="number" min={5} max={1440} value={draft.duration} onChange={e=>change({...draft,duration:e.target.value})}/></label></div><div className="channelFormActions"><button className="action" type="button" onClick={()=>write(false)}>{L('保留草稿|Keep draft')}</button><button className="primary" disabled={busy||!view.canCreateEvents||!draft.title.trim()||!draft.description.trim()}>{L(draft.immediate?'立即開始|Start now':'儲存活動|Save event')}</button></div></form>}
      <div className="channelTabs">{[['upcoming','即將與正在進行|Upcoming & live'],['mine','我已報名|My RSVPs'],['all','全部活動|All events']].map(([value,label])=><button key={value} className={filter===value?'active':''} onClick={()=>setFilter(value)}>{L(label)}</button>)}</div>
      <div className="eventList">{events.map(ev=><article className={'eventCard '+ev.status} key={ev.id}><div className="eventDate"><b>{date(ev.startsAt)}</b><span>{clock(ev.startsAt)}</span></div><div className="eventDetails"><div className="eventEyebrow"><span><I n={modeIcon[ev.mode]} z={16}/>{L(modes[ev.mode])}</span><span className="channelPill">{L({scheduled:'預定|Scheduled',live:'進行中|Live',ended:'已結束|Ended',cancelled:'已取消|Cancelled'}[ev.status])}</span><span>{ev.duration} {L('分鐘|minutes')}</span></div><h3>{ev.title}</h3><p>{ev.description}</p><div className="eventAttendees"><span>{L('主持|Host')} · {publicMember(ev.author).name}</span><span>{ev.attendees.length} {L('人報名|RSVPs')}</span></div><div className="eventActions">{['scheduled','live'].includes(ev.status)&&<><button className={ev.attendees.includes(s.me)?'action selected':'action'} disabled={busy} onClick={()=>run({action:'event.rsvp',id:ev.id})}><I n={ev.attendees.includes(s.me)?'check':'plus'}/>{L(ev.attendees.includes(s.me)?'已報名 · 取消|Going · Cancel':'報名參加|RSVP')}</button>{ev.status==='live'&&<button className="primary" onClick={()=>{select(ev.room);browse(false);}}>{L('進入活動|Open event')}</button>}{(view.canManageEvents||(ev.author===s.me&&view.canCreateEvents))&&<>{ev.status==='scheduled'&&<><button className="action" disabled={busy} onClick={()=>editEvent(ev)}>{L('編輯|Edit')}</button><button className="action" disabled={busy} onClick={()=>run({action:'event.start',id:ev.id})}>{L('立即開始|Start now')}</button></>}<button className="action danger" disabled={busy} onClick={()=>run({action:ev.status==='live'?'event.end':'event.cancel',id:ev.id})}>{L(ev.status==='live'?'結束活動|End event':'取消活動|Cancel event')}</button></>}</>}</div></div></article>)}</div>{!events.length&&<Empty icon="calendar-days" title="這裡還沒有活動|No events here yet">試試查看全部活動，或安排下一次見面。|View all events or plan the next gathering.</Empty>}
    </>}
    <History a={a}/>
  </section>;
}
export function ChannelSurface({a}) {
  if(!a.channelView) return <section className="channelSurface"><Empty icon="lock-keyhole" title="此頻道的服務尚未連接|Channel service is not connected">服務連接後即可使用此頻道。|This channel will be available when its service is connected.</Empty></section>;
  const Surface={voice:VoiceChannel,forum:ForumChannel,notice:NoticeChannel,event:EventChannel}[channelKind(a)];
  return Surface?<Surface key={`${s.me}:${a.id}`} a={a}/>:null;
}
