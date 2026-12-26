import { delivery } from './delivery';
import { channelKind } from './channel-model';
import './settings-refined.css';
import tone from './art/tone.ogg?url';
import { Connection } from './mail';
import { Transfer } from './transfer';
import { matchesSheet, sheetKey, readSheet, stash, stage, Modal } from './ui';
import { tagged } from './navigation';
import React, { useState, useRef, useEffect } from 'react';
import {
  u,
  p,
  s,
  x,
  client,
  get,
  who,
  me,
  L,
  time,
  stamp,
  status,
  colors,
  set,
  settings,
  go,
  jump,
  profile,
  submit,
  pref,
  dialog,
  input,
  ask,
  back,
  close,
  toast,
  menu,
  error,
  Avatar,
  I,
  B,
  Row,
  Select,
  Toggle,
} from './ui';
import { Dock, call, Video } from './calls';
import { Governance } from './governance';
import { Security } from './security';
import { media } from './messages';
const sections = {
  info: ['user-round', '帳號與個人資料|Account & profile'],
  contacts: ['contact', '聯絡人與申請|Contacts'],
  privacy: ['eye', '隱私與例外|Privacy'],
  security: ['lock-keyhole', '安全與裝置|Security & devices'],
  chat: ['message-square', '輸入與對話整理|Typing & organization'],
  record: ['history', '訊息操作與記錄|Message actions'],
  notice: ['bell', '通知與預覽|Notifications & previews'],
  audio: ['mic', '音訊與視訊|Audio & video'],
  appearance: ['palette', '外觀|Appearance'],
  language: ['languages', '語言與無障礙|Language & access'],
  storage: ['download', '儲存與下載|Storage'],
  connection: ['plug-zap', '連線|Connection'],
  about: ['info', '關於|About'],
  members: ['users-round', '成員|Members'],
  spaces: ['space', '空間與頻道|Spaces & channels'],
  roles: ['contact-round', '角色|Roles'],
  rights: ['sliders-horizontal', '權限與例外|Permissions'],
  invite: ['link', '邀請與審核|Invitations'],
  audit: ['scroll-text', '操作記錄|Activity log'],
  shared: ['images', '共享內容|Shared content'],
  policy: ['server-cog', '安全與審核|Moderation'],
  apps: ['blocks', '應用與指令|Apps & commands'],
  exit: ['log-out', '退出|Leave'],
};
const settingKeywords = {
  info: '名稱 頭像 簡介 狀態 私人 備註 name avatar photo bio status private note',
  contacts: '聯絡人 申請 封鎖 好友 contact request blocked friends',
  privacy: '已讀 上線 例外 電話 生日 音樂 封面 read receipts last seen exceptions calls birthday cover',
  security: '裝置 登入 鎖定 安全 device session lock security',
  chat: 'Enter 換行 快捷鍵 標籤 草稿 輸入 keyboard send line break tags typing drafts',
  record: '撤回 刪除 操作記錄 recall delete event history',
  notice: '靜音 預覽 通知 提及 時間 mute preview notifications mentions duration',
  audio: '麥克風 攝影機 喇叭 測試 microphone camera speaker devices test',
  appearance: '配色 主題 字體 大小 密度 動態 theme color density font size motion',
  language: '中文 英文 無障礙 語言 閱讀 language accessibility reading',
  storage: '附件 下載 草稿 清理 檔案 storage attachments download drafts cleanup',
  connection: '佇列 離線 重試 連線 pending outbox offline retry connection',
  about: '版本 授權 release version licenses about',
  members: '成員 加入 身分 管理 member role manage',
  spaces: '空間 頻道 排序 分類 引用 space channel order category references',
  roles: '角色 權限 優先 等級 role permission hierarchy level',
  rights: '權限 繼承 例外 允許 禁止 access permission inherit exceptions allow deny',
  invite: '邀請 審核 連結 加入 invite review link joining',
  audit: '操作 關鍵幀 記錄 事件 audit actions keyframes events log',
  shared: '檔案 媒體 圖片 連結 files media pictures links',
  policy: '安全 審核 發言 內容 慢速規則 moderation posting content slowmode',
  apps: '應用 指令 Webhook 整合 apps commands integrations',
  exit: '離開 退出 leave exit',
};
const settingDescriptions = {
  privacy: '分開管理已讀、聯絡方式和個人資料；個別例外在原位置展開。|Manage read receipts, contact rules and profile visibility separately. Expand exceptions in place.',
  chat: '設定送出方式和對話標籤。變更在儲存後生效，未儲存內容保留為本機草稿。|Choose send behavior and organize chats. Changes apply when saved; unfinished edits stay as a local draft.',
  notice: '先選擇接收範圍，再決定預覽內容；暫時靜音到期後恢復原設定。|Choose delivery and preview independently. Temporary mute restores your original preference when it expires.',
  audio: '選擇實際裝置，並在這裡測試輸入、輸出與攝影機。|Choose available devices and test the microphone, speakers and camera here.',
  roles: '依角色整理授權及優先順序；調整角色不會自動授予頻道存取權。|Arrange role permissions and priority. A group role does not automatically grant channel access.',
  rights: '先選擇授權對象，再於原頁調整各項權限與個別例外。|Choose a subject, then edit permissions and exceptions on this page.',
  policy: '把發言規則、審核和內容限制分開管理。|Manage posting, moderation and content restrictions in separate sections.',
  storage: '查看尚未送出的文字和附件，再選擇需要清理的內容。|Review unsent text and attachments before choosing what to clear.',
};
const types = {
  self: '個人設定|Personal settings',
  chat: '私聊設定|Chat settings',
  group: '組織設定|Group settings',
  room: '房間設定|Room settings',
  channel: '頻道設定|Channel settings',
};
function openProfile(a) {
  set({
    stage: 'home',
    profile: a.id,
    mobile: 'body',
    profileFrom: u.prior,
    profileStack: [],
    profileOffsets: {},
  });
}
function shared(a) {
  const list =
    a?.messages.filter(
      (m) => !m.deleted?.[s.me] && !m.recalled && (m.url || m.type === 'link'),
    ) || [];
  const groups = [
    ['images', '相片與影片|Photos & video', ['photo', 'gif', 'movie']],
    ['link', '連結|Links', ['link']],
    ['file', '檔案與音訊|Files & audio', []],
  ];
  return list.length ? (
    <>
    <div className="mediaFacts">
      <span>{L('可用項目|Available items')} <b>{list.length}</b></span>
      <span>{L('最近分享|Last shared')} <b>{stamp(list.reduce((max,m)=>Math.max(max,m.time),0))}</b></span>
    </div>
    {groups.map(([icon, title, types]) => {
      const items = list.filter((m) =>
        types.length
          ? types.includes(m.type)
          : !groups.some(([, , entries]) => entries.includes(m.type)),
      );
      if (!items.length) return null;
      return (
        <section key={icon} className="settingMedia">
          <h4>
            {L(title)} · {items.length}
          </h4>
          {items
            .slice()
            .reverse()
            .map((m) => (
              <button
                key={m.id}
                className="row"
                onClick={() => {
                  go(a.id, m.id, true);
                  if (m.url && m.type !== 'link') media(m);
                }}
              >
                {['photo', 'gif'].includes(m.type) && !p.hidePictures ? (
                  <img src={m.url} alt="" />
                ) : (
                  <I n={icon} />
                )}
                <span className="flex">
                  {m.text}
                  <small>
                    {who(m.sender).name}
                    {m.bytes ? ' · ' + Math.ceil(m.bytes / 1024) + ' KB' : ''}
                  </small>
                </span>
                <small>{stamp(m.time)}</small>
                <I n="chevron-right" z={16} />
              </button>
            ))}
        </section>
      );
    })}</>
  ) : (
    <p>{L('尚無共享檔案或連結|No shared files or links')}</p>
  );
}
function relation(a, embedded = false) {
  const k = 'friend:' + a.id,
    blocked = p['block:' + a.id],
    friend = p[k] ?? (a.id === 'yuna' ? 'stranger' : 'yes');
  return (
    <>
      {embedded ? (
        <fieldset className="sheetFields" disabled={!u.editor || u.editor.busy}>
          <label className="field">
            {L('私人備註|Private note')}
            <input
              maxLength={90}
              value={p['note:' + a.id] || ''}
              placeholder={L('只有你看得見|Only visible to you')}
              onChange={(e) => pref({ ['note:' + a.id]: e.target.value })}
            />
          </label>
          <p className="fieldHint">{L('備註只保存在你的帳號，不會分享給對方。|Your note is private to your account and is never shared with this person.')}</p>
        </fieldset>
      ) : (
        <Row
          l="私人備註|Private note"
          n="sticky-note"
          sub={p['note:' + a.id] && <>{p['note:' + a.id]}</>}
          on={() => settings(a.id, 'info')}
        />
      )}
      {embedded && <h4>{L('聯絡關係|Relationship')}</h4>}
      {!blocked && (
        <Row
          n="contact"
          l={
            friend === 'yes'
              ? '移除聯絡人|Remove contact'
              : friend === 'pending'
                ? '取消申請|Cancel request'
                : '送出聯絡人申請|Send contact request'
          }
          on={() =>
            ask('聯絡人|Contact', a.name, () =>
              pref({ [k]: friend === 'stranger' ? 'pending' : 'stranger' }),
            )
          }
        />
      )}
      {!embedded && (
        <Row
          n="bell"
          l="私聊設定|Chat settings"
          on={() => settings(a.id, 'notice')}
        />
      )}
      <Row
        n="user-round-minus"
        danger
        l={blocked ? '解除封鎖|Unblock' : '封鎖|Block'}
        on={() =>
          ask('聯絡人|Contact', a.name, () =>
            pref({ ['block:' + a.id]: !blocked }),
          )
        }
      />
      <Row
        n="circle-alert"
        l="檢舉|Report"
        on={() =>
          dialog(
            '檢舉|Report',
            input('原因|Reason', 'reason'),
            '送出|Submit',
            (d) =>
              submit('report', d, a.id).then(() =>
                toast('已記錄於本機|Recorded locally'),
              ),
          )
        }
      />
    </>
  );
}
import { ProfilePage } from './profiles';
export function Profile() {
  return (
    <ProfilePage edit={() => settings('self', 'info')} relation={relation} />
  );
}
function Crop({ a, save }) {
  const [url, src] = useState(''),
    [zoom, Z] = useState(1),
    [offset, O] = useState(0),
    canvas = useRef(),
    small = useRef();
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  useEffect(() => {
    if (!url) return;
    const img = new Image();
    img.onload = () => {
      const n = Math.min(img.width, img.height) / zoom;
      canvas.current
        ?.getContext('2d')
        .drawImage(
          img,
          ((img.width - n) * (offset + 1)) / 2,
          (img.height - n) / 2,
          n,
          n,
          0,
          0,
          128,
          128,
        );
      if (canvas.current)
        small.current?.getContext('2d').drawImage(canvas.current, 0, 0, 42, 42);
    };
    img.src = url;
    return () => {
      img.onload = null;
    };
  }, [url, zoom, offset]);
  return (
    <>
      <div className="line">
        {['room', 'images', 'leaf', 'sun', 'headphones', 'moon', 'star']
          .filter((k) => k !== 'leaf')
          .map((k) => (
            <B key={k} n={k} l={k} on={() => save(k)} />
          ))}
      </div>
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => {
          const f = e.target.files[0];
          if (!f) return;
          if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size > 1500000)
            return toast('請選擇小於 1.5 MB 的圖片|Use an image under 1.5 MB');
          const img = new Image(),
            v = URL.createObjectURL(f);
          img.onload = () => src(v);
          img.onerror = () => toast('圖片無法讀取|Invalid image');
          img.src = v;
        }}
      />
      {url && (
        <>
          <div className="identity">
            <canvas
              ref={canvas}
              width="128"
              height="128"
              style={{ borderRadius: '50%' }}
            />
            <canvas
              ref={small}
              width="42"
              height="42"
              style={{
                width: 42,
                height: 42,
                objectFit: 'cover',
                borderRadius: '50%',
              }}
            />
          </div>
          <label className="field">
            {L('縮放|Zoom')}
            <input
              type="range"
              min="1"
              max="3"
              step=".1"
              value={zoom}
              onChange={(e) => Z(+e.target.value)}
            />
          </label>
          <label className="field">
            {L('水平位置|Position')}
            <input
              type="range"
              min="-1"
              max="1"
              step=".02"
              value={offset}
              onChange={(e) => O(+e.target.value)}
            />
          </label>
          <button
            type="button"
            className="primary"
            onClick={() => save(canvas.current.toDataURL())}
          >
            {L('套用|Apply')}
          </button>
        </>
      )}
      <Row
        l="重設|Reset"
        n="rotate-ccw"
        on={() => save(a.kind === 'room' ? 'room' : '')}
      />
    </>
  );
}
function Preview({ name }) {
  return (
    <div className="preview" style={colors(name)}>
      <div>
        <Avatar a={me} size={24} />
        <b>{me.name}</b>
      </div>
      <span>{L('河邊見！|By the river!')}</span>
      <span>
        {(p.avatars || 'both') === 'both' && <Avatar a={me} size={16} />}{' '}
        {L('晚點見|See you')} <small>10:39</small>
      </span>
    </div>
  );
}
function InputLevel({ stream }) {
  const meter = useRef(null);
  useEffect(() => {
    if (!window.AudioContext) return;
    const audio = new AudioContext(), analyser = audio.createAnalyser();
    audio.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    let frame;
    const sample = () => {
      analyser.getByteTimeDomainData(data);
      let peak = 0;
      for (const n of data) peak = Math.max(peak, Math.abs(n - 128));
      meter.current.value = peak;
      frame = requestAnimationFrame(sample);
    };
    sample();
    return () => {cancelAnimationFrame(frame); audio.close()};
  }, [stream]);
  return <label className="row"><span className="flex">{L('輸入音量|Input level')}</span><meter ref={meter} max="128" /></label>;
}

function TestOutput({missing}) {
  const ref=useRef(null);
  const [playing,toggle]=useState(false);
  const sink=p.audiooutput || '';
  useEffect(()=>()=>{ref.current?.pause();ref.current=null},[sink]);
  async function check() {
    if(ref.current){ref.current.pause();ref.current=null;toggle(false);return}
    const a=ref.current=new Audio(tone);
    const end=()=>{if(ref.current===a){ref.current=null;toggle(false)}};
    a.onended=end;
    toggle(true);
    try{
      if(sink) await a.setSinkId(sink);
      if(ref.current===a) await a.play();
    } catch {
      if(ref.current===a) {end();toast('無法播放，請檢查輸出裝置。|Check your output device.')}
    }
  }
  return <Row n="volume-2" l={playing?'停止播放|Stop playback':'測試喇叭|Test speaker'} disabled={missing} on={check}/>;
}
function Devices() {
  const [stream, S] = useState(null), [devices, D] = useState(null), [waiting, W] = useState(false);
  const list = devices || [];
  const missing = (kind) => !!p[kind] && !list.some((d) => d.kind === kind && d.deviceId === p[kind]);
  const request = useRef(0);
  const edit = !!u.editor && !u.editor.busy;
  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const rows = await navigator.mediaDevices?.enumerateDevices();
        if (active) D(rows || []);
      } catch (e) {
        if (active) {D([]);error(e)}
      }
    };
    refresh();
    navigator.mediaDevices?.addEventListener('devicechange',refresh);
    return () => {active = false; navigator.mediaDevices?.removeEventListener('devicechange',refresh)};
  }, [stream]);
  useEffect(() => {
    if (!edit) {S(null); W(false)}
    return () => {request.current++; stream?.getTracks().forEach(t => t.stop())};
  }, [stream, edit,p.audioinput,p.videoinput]);
  async function test(audio) {
    const token = ++request.current;
    W(true);
    try {
      const k = audio ? 'audioinput' : 'videoinput';
      const input = await navigator.mediaDevices.getUserMedia({
        [audio ? 'audio' : 'video']: p[k] ? {deviceId:{exact:p[k]}} : true
      });
      if (request.current !== token || u.stage !== 'settings' || !u.editor || u.section !== 'audio') {input.getTracks().forEach(t=>t.stop());return}
      input.getTracks().forEach(t=>t.onended=()=>S(null));
      S(input);
    } catch (e) {
      if (request.current === token) toast(['NotFoundError','OverconstrainedError'].includes(e.name)
        ? '找不到所選裝置，請重新選擇。|Device unavailable. Choose another device.'
        : '未能取得裝置權限|Device access unavailable');
    } finally {if(request.current===token) W(false)}
  }
  return (
    <>
      {['audioinput', 'videoinput', 'audiooutput'].map((k, i) => {
        const unavailable = missing(k);
        const label = ['麥克風|Microphone', '攝影機|Camera', '喇叭|Speaker'][i];
        return (
          <Row key={k} l={label} sub={devices && unavailable
            ? '請重新選擇裝置或改用系統預設，再儲存。|Choose a listed device or the system default and save.'
            : L(['用於語音通話及會議|Voice calls and meetings','用於視訊與本機預覽|Video calls and preview','播放通話中的遠端聲音|Remote call audio'][i])}>
            <select aria-label={L(label)} value={p[k] || ''}
              onChange={(e) => {
                if (k !== 'audiooutput') {request.current++;W(false);S(null)}
                pref({ [k]: e.target.value });
              }}>
              <option value="">{L('系統預設|System default')}</option>
              {unavailable && <option value={p[k]} disabled>
                {L(devices ? '原裝置無法使用|Saved device unavailable' : '正在檢查裝置|Checking device')}
              </option>}
              {list.filter(d => d.kind === k && d.deviceId).map((d,n) =>
                <option key={d.deviceId} value={d.deviceId}>{d.label || L(label)+' '+(n+1)}</option>)}
            </select>
          </Row>
        );
      })}
      <h4>{L('已儲存的通話裝置|Saved call devices')}</h4>
      <dl className="soundRoutes">{['audioinput','videoinput','audiooutput'].map((k,i)=>{
        const current=s.prefs[k];
        const device=list.find(d=>d.kind===k && d.deviceId===current);
        return <div key={k}><dt><I n={['mic','video','volume-2'][i]} z={17}/>
          {L(['輸入|Input','影像|Video','輸出|Output'][i])}</dt>
          <dd>{!current?L('系統預設|System default'):device?.label || L(devices?'無法辨識裝置|Device not recognized':'讀取中|Checking')}</dd>
          {current!==p[k] && <small>{L('待儲存|Unsaved')}</small>}</div>
      })}</dl>
      <h4>{L('本機測試|Device check')}</h4>
      <div className="mediaFacts" role="status">
        <span>{L('瀏覽器可見裝置|Devices listed by browser')} <b>{list.length}</b></span>
        <span>{L('預覽|Preview')} <b>{L(waiting?'等待授權|Waiting for permission':stream?.getVideoTracks().length?'攝影機使用中|Camera active':stream?'麥克風使用中|Microphone active':'已停止|Stopped')}</b></span>
      </div>
      <p className="policyNote">{L('預覽只在本機執行。切換輸入裝置或離開編輯時，預覽會停止。|Preview stays on this device and stops when you switch inputs or leave the editor.')}</p>
      {waiting ? <button className="action" onClick={()=>{request.current++;W(false)}}>{L('取消等待|Cancel request')}</button> : stream ? (
        <>
          {stream.getVideoTracks().length ? (
            <div className="deviceFeed"><Video stream={stream} /></div>
          ) : (
            <InputLevel stream={stream} />
          )}
          <button className="action" onClick={() => S(null)}>
            {L('停止預覽|Stop preview')}
          </button>
        </>
      ) : (
        <>
          <Row l="測試麥克風|Check microphone" n="mic" disabled={missing("audioinput")} on={() => test(true)} />
          <Row l="預覽攝影機|Preview camera" n="video" disabled={missing("videoinput")} on={() => test(false)} />
          <TestOutput key={p.audiooutput || 'default'} missing={missing('audiooutput')}/>
        </>
      )}
    </>
  );
}
const privacy = [
  'StatusTimestamp',
  'ChatInvite',
  'PhoneCall',
  'PhoneP2P',
  'Forwards',
  'ProfilePhoto',
  'PhoneNumber',
  'AddedByPhone',
  'VoiceMessages',
  'About',
  'Birthday',
  'SavedMusic',
  'ProfileCover',
];
function invalidTag(tags,i) {
  const name = tags[i].name.trim()
  return !name || tags.some((t,j)=>i!==j && t.name.trim()===name)
}
function TagRows() {
 const tags=p.tags||[], available=s.list.filter(x=>!x.group);
 const update=(i,patch)=>pref({tags:tags.map((t,j)=>i===j?{...t,...patch}:t)});
 const move=i=>{const reordered=[...tags];[reordered[i-1],reordered[i]]=[reordered[i],reordered[i-1]];pref({tags:reordered})}
 const add=()=>{
  pref({tags:[...tags,{name:'',auto:false,items:[]}]})
  requestAnimationFrame(()=>{const d=document.querySelector('.tagEditor:last-of-type');if(!d)return;d.open=true;d.querySelector('input').focus()})
 }
 return <>
 {tags.map((tag,i)=>{
  const checked=available.filter(x=>tagged(tag,x)).map(x=>x.id)
  const invalid=invalidTag(tags,i)
  return <details key={i} className="tagEditor">
   <summary><b>{tag.name||L('未命名|Untitled')}</b><small>{checked.length} {L('個對話|chats')}</small></summary>
   <label className="field">{L('標籤名稱|Tag name')}<input value={tag.name} aria-invalid={invalid} aria-describedby={invalid?'tagProblem'+i:undefined} onChange={e=>update(i,{name:e.target.value})}/></label>
   {invalid && <p className="danger" role="alert" id={'tagProblem'+i}>{L('請填寫不重複的標籤名稱。|Enter a unique tag name.')}</p>}
   <Toggle l="自動加入新對話|Include new conversations" v={tag.auto} on={auto=>update(i,{auto,items:checked,excluded:available.filter(x=>!checked.includes(x.id)).map(x=>x.id)})}/>
   <div className="tagChoices">{available.map(x=><label key={x.id}><input type="checkbox" checked={checked.includes(x.id)} onChange={e=>{
    const items=e.target.checked?[...checked,x.id]:checked.filter(id=>id!==x.id)
    update(i,{items,excluded:available.filter(x=>!items.includes(x.id)).map(x=>x.id)})
   }}/>{x.name}</label>)}</div>
   <div className="line">{i>0&&<button onClick={()=>move(i)}>{L('上移|Move up')}</button>}
   <button className="danger" onClick={()=>pref({tags:tags.filter((_,j)=>i!==j)})}>{L('移除標籤，保留對話|Remove tag, keep chats')}</button></div>
  </details>
 })}
 <Row n="plus" l="新增標籤|New tag" on={add}/>
 </>
}
function Personal({ k, a }) {
  const toggle = (key, l, sub) => (
    <Toggle {...{ l, sub }} v={p[key]} on={(v) => pref({ [key]: v })} />
  );
  const size = (
    <Row l="文字大小|Text size">
      <input
        aria-label={L('文字大小|Text size')}
        style={{ maxWidth: '46%' }}
        type="range"
        min="90"
        max="200"
        step="10"
        value={p.size || 100}
        onChange={(e) => pref({ size: +e.target.value })}
      />
      {p.size || 100}%
    </Row>
  );
  if (k === 'contacts')
    return (
      <>
        {s.list
          .filter((a) => a.kind === 'chat')
          .map((a) => (
            <Row
              key={a.id}
              l={a.name}
              sub={
                p['block:' + a.id]
                  ? '已封鎖|Blocked'
                  : p['friend:' + a.id] === 'pending'
                    ? '待回覆|Pending'
                    : (p['friend:' + a.id] ||
                          (a.id === 'yuna' ? 'stranger' : 'yes')) === 'yes'
                      ? '聯絡人|Contact'
                      : '非聯絡人|Not a contact'
              }
              on={() => openProfile(a)}
            />
          ))}
      </>
    );
  if (k === 'privacy')
    return (
      <>
        <p className="policyNote">
          <I n="eye" z={18} />
          {L(
            '上線狀態為雙向分享。只有彼此允許，雙方才能看到線上標記與最後上線時間。選擇「所有人」會擴大分享範圍，封鎖優先於例外。|Presence is mutual. Both people must allow sharing to see online indicators and last seen. Everyone widens your audience. Blocks override exceptions.',
          )}
        </p>
        {toggle(
          'readReceipts',
          '分享已讀狀態|Share read receipts',
          '預設關閉。雙方都開啟才互相顯示私聊已讀。關閉不影響自己的未讀標記。|Off by default. Both people must opt in for private chats. Your own unread counts work independently.',
        )}
        {[0, 4, 5, 9, 10, 11, 12, 1, 2, 3, 6, 7, 8].map((i) => {
          const key = privacy[i];
          const l = [
            '最後上線|Last seen',
            '群組邀請|Invitations',
            '來電|Calls',
            '通話直連|Direct connections',
            '轉寄來源|Forward attribution',
            '個人相片|Profile picture',
            '電話號碼|Phone number',
            '透過號碼找到我|Find by phone',
            '語音訊息|Voice messages',
            '個人簡介|Bio',
            '生日|Birthday',
            '個人音樂|Music',
            '個人封面|Profile cover',
          ][i];
          return (
            <React.Fragment key={key}>
              {({0:'個人資料與狀態|Profile & presence',1:'聯絡與邀請|Contact & invitations'})[i] && <h4>{L(({0:'個人資料與狀態|Profile & presence',1:'聯絡與邀請|Contact & invitations'})[i])}</h4>}
            <section className="audience">
              <Select
                l={l}
                v={p[key] || 'contacts'}
                opts={{
                  everyone: '所有人|Everyone',
                  contacts: '聯絡人|Contacts',
                  nobody: '沒有人|Nobody',
                }}
                on={(v) => pref({ [key]: v })}
              />
              <details className="privacyExceptions">
                <summary>
                  {L('例外名單|Exceptions')} ·{' '}
                  {
                    Object.values(p['exceptions:' + key] || {}).filter(Boolean)
                      .length
                  }
                </summary>
                {s.list
                  .filter((x) => x.kind === 'chat')
                  .map((x) => (
                    <label className="row" key={x.id}>
                      <span className="flex">{x.name}</span>
                      <select
                        aria-label={x.name}
                        value={p['exceptions:' + key]?.[x.id] || ''}
                        onChange={(e) =>
                          pref({
                            ['exceptions:' + key]: {
                              ...p['exceptions:' + key],
                              [x.id]: e.target.value,
                            },
                          })
                        }
                      >
                        <option value="">{L('預設|Default')}</option>
                        <option value="yes">{L('一律允許|Allow')}</option>
                        <option value="no">{L('一律禁止|Deny')}</option>
                      </select>
                    </label>
                  ))}
              </details>
            </section>
            </React.Fragment>
          );
        })}
      </>
    );
  if (k === 'info')
    return (
      <>
        <IdentityFields a={me} self />
        <Row
          n="eye"
          l="我的主頁與訪客視角|My profile and visitor view"
          on={() => openProfile(me)}
        />
        <h4>{L('隱私與聯絡|Privacy & contacts')}</h4>
        <Row
          n="users-round"
          l="管理聯絡人|Manage contacts"
          end={String(
            s.list.filter(
              (o) =>
                o.kind === 'chat' &&
                (p['friend:' + o.id] ??
                  (o.id === 'yuna' ? 'stranger' : 'yes')) === 'yes',
            ).length,
          )}
          on={() => set({ section: 'contacts' })}
        />
        <Row
          n="eye"
          l="個人資料可見範圍|Profile visibility"
          sub={L('頭像、狀態與個別例外|Photo, status and exceptions')}
          on={() => set({ section: 'privacy' })}
        />
        <h4>{L('目前工作階段|Current session')}</h4>
        <Row
          n="monitor"
          l="檢視裝置與安全狀態|Review devices and security"
          end={s.online ? L('已連線|Connected') : L('離線|Offline')}
          on={() => set({ section: 'security' })}
        />
        <Row
          n="lock-keyhole"
          l="鎖定工作階段|Lock session"
          on={() => client.owner.dispatch({ type: 'session-lock' })}
        />
        <Row
          danger
          n="log-out"
          l="離開工作區|Exit workspace"
          on={() =>
            ask(
              '離開工作區|Exit',
              '通話將結束，保留已儲存的本機資料。|Calls end. Local data stays.',
              () => location.reload(),
              '離開工作區|Exit workspace',
              true,
            )
          }
        />
      </>
    );
  if (k === 'appearance')
    return (
      <>
        <h4>{L('色彩主題|Theme')}</h4>
        <div className="themes">
          {['Sound', 'Dusk', 'Contrast', 'System'].map((name, i) => (
            <button
              key={name}
              aria-pressed={(p.theme || 'Sound') === name}
              onClick={() => {
                if (name !== 'Contrast') return pref({ theme: name });
                if (p.theme === 'Contrast')
                  return pref({
                    theme: ['Dusk', 'System'].includes(p.priorTheme)
                      ? p.priorTheme
                      : 'Sound',
                  });
                return pref({ priorTheme: p.theme || 'Sound', theme: name });
              }}
            >
              <Preview name={name} />
              {L(
                [
                  '淺色|Light',
                  '深色|Dark',
                  '高對比|Contrast',
                  '跟隨系統|System',
                ][i],
              )}
            </button>
          ))}
        </div>
        <h4>{L('會話密度|Density')}</h4>
        <div className="segment">
          {['舒適|Comfortable', '緊湊|Compact'].map((l, i) => (
            <button
              className={!!p.tight === !!i ? 'selected' : ''}
              key={l}
              onClick={() => pref({ tight: !!i })}
            >
              {L(l)}
            </button>
          ))}
        </div>
        <Select
          l="對話頭像|Chat avatars"
          opts={{
            both: '雙方頭像|Both sides',
            reserve: '隱藏並留白|Hide, reserve space',
            none: '隱藏並靠邊|Hide, align to edge',
          }}
          v={p.avatars || 'both'}
          on={(avatars) => pref({ avatars })}
        />
        <Select
          l="捲軸顯示|Scrollbar"
          opts={{
            1000: '1 秒|1 second',
            3000: '3 秒|3 seconds',
            5000: '5 秒|5 seconds',
            10000: '10 秒|10 seconds',
            always: '常駐|Always',
          }}
          v={p.fade || '5000'}
          on={(fade) => pref({ fade })}
        />
        {size}
        <Preview name={p.theme} />
        {toggle('reduce', '減少動態效果|Reduce motion')}
        <Row
          l="還原外觀|Reset appearance"
          on={() =>
            ask(
              '還原外觀|Reset appearance',
              '其他設定不變。|Other preferences are preserved.',
              () =>
                pref({
                  theme: 'Sound',
                  avatars: 'both',
                  fade: '5000',
                  size: 100,
                  tight: false,
                  reduce: false,
                }),
            )
          }
        />
      </>
    );
  if (k === 'language')
    return (
      <>
        <Select
          l="語言|Language"
          opts={{ 'zh-Hant': '繁體中文', en: 'English' }}
          v={p.lang || 'zh-Hant'}
          on={(lang) => pref({ lang })}
        />
        <h4>{L('閱讀與動態|Reading and motion')}</h4>
        {size}
        <Preview name={p.theme} />
        {toggle('reduce', '減少動態效果|Reduce motion')}
      </>
    );
  if (k === 'security') return <Security />;
  if (k === 'audio') return <Devices />;
  if (k === 'record')
    return (
      <>
        <Select
          l="操作記錄|Message events"
          v={p.record || 'plain'}
          on={(record) => pref({ record })}
          opts={{ plain: '精簡|Compact', icon: '圖示與文字|Icon & text' }}
        />
        <div className="settingsPreview"><small>{L('顯示效果預覽|Display preview')}</small>
        <div className="bar">
          {p.record === 'icon' && <I n="undo-2" />}14:20 {me.name}{' '}
          {L('撤回了一條訊息|recalled a message')}
        </div>
        <div className="bar">
          {p.record === 'icon' && <I n="trash-2" />}14:24 {me.name}{' '}
          {L('刪除了一條訊息|deleted a message')}
        </div></div>
        <h4>{L('移除本機副本|Remove local copies')}</h4>
        <p>
          {L(
            '只刪除這台裝置的副本。分享操作記錄也不會刪除對方的副本。|Removing your copy leaves the other person’s copy intact, even if you share the event.',
          )}
        </p>
        {toggle(
          'notifyRemoval',
          '刪除時預選同步記錄|Preselect sharing a deletion record',
        )}
      </>
    );
  if (k === 'chat') {
    const self = a.id === s.me;
    const scoped = p['newline:' + a.id];
    const newline = self ? !!p.newline : !!(scoped ?? p.newline);
    return (
      <>
        <fieldset className="sheetFields" disabled={!u.editor || u.editor.busy}>
        {self ? toggle(
          'newline',
          'Enter 換行|Enter adds a line',
          '預設為關閉：Enter 送出，Ctrl / ⌘ + Enter 換行。|Off by default: Enter sends; Ctrl / ⌘ + Enter inserts a line.',
        ) : <Select
          l="此處的 Enter 功能|Enter behavior in this conversation"
          v={scoped == null ? 'inherit' : scoped ? 'line' : 'send'}
          opts={{inherit:'沿用個人設定|Use personal preference',send:'Enter 送出|Enter sends',line:'Enter 換行|Enter adds a line'}}
          on={value=>pref({['newline:'+a.id]:value==='inherit'?null:value==='line'})}
        />}
        <div className="shortcutSample" aria-live="polite">
          <span>{L('送出訊息|Send message')}</span><kbd>{newline?'Ctrl / ⌘ + Enter':'Enter'}</kbd>
          <span>{L('插入換行|Insert line break')}</span><kbd>{newline?'Enter':'Ctrl / ⌘ + Enter'}</kbd>
        </div>
        <p className="fieldHint">{L('Shift + Enter 也可換行。輸入法候選字確認不會送出訊息。|Shift + Enter also inserts a line. Confirming an input-method candidate never sends the message.')}</p>
        {self && <>
          <h4>{L('訊息顯示|Message display')}</h4>
          {toggle('hidePictures', '收合圖片|Collapse pictures','以檔案名稱顯示圖片，點擊後預覽。|Show the file name and open the image on demand.')}
          <h4>{L('管理標籤|Manage tags')}</h4>
          <TagRows />
        </>}
        </fieldset>
        {!self && <>
          <h4>{L('這個對話的草稿|Draft for this conversation')}</h4>
          <Row n="pencil" l={p['draft:'+a.id] ? '繼續撰寫草稿|Continue draft' : '開啟對話|Open conversation'}
            sub={p['draft:'+a.id] ? String(p['draft:'+a.id]).slice(0,80) : '送出前會保留文字草稿。|Text is kept as a draft until you send it.'}
            on={()=>go(a.id)} />
        </>}
        <details className="keyboardReference">
          <summary>{L('鍵盤快捷鍵|Keyboard shortcuts')}</summary>
          <div className="shortcutSample">
            <span>{L('搜尋|Search')}</span><kbd>Ctrl / ⌘ + K</kbd>
            <span>{L('訊息選單|Message menu')}</span><kbd>Shift + F10</kbd>
            <span>{L('離開選取|Exit selection')}</span><kbd>Esc</kbd>
          </div>
        </details>
      </>
    );
  }
  if (k === 'notice') {
    const self = a.id === s.me;
    const key = 'notice:' + a.id,
      hide = 'hide:' + a.id;
    const stored = p[key] ?? (self ? 'all' : 'inherit');
    const {hidden:isHidden,mode} = delivery(p,s.me,a);
    const mute = p.muted?.includes(a.id);
    const muteKey = 'muteUntil:' + a.id;
    const until = Number(p[muteKey] || 0);
    const timed = until > Date.now();
    const deadline = timed ? new Date(until).toLocaleString(p.lang === 'en' ? 'en-US' : 'zh-TW', {month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}) : '';
    const labels = {
      all: '所有訊息|All messages',
      mentions: '只在提及我時|Mentions only',
      none: '靜音|Muted',
    };
    return (
      <>
        <Select
          l="接收通知|Notifications"
          v={mute ? 'none' : stored}
          on={(v) =>
            pref({
              [key]: v === 'inherit' ? null : v,
              [muteKey]: 0,
              muted: (p.muted || []).filter((id) => id !== a.id),
            })
          }
          opts={
            self
              ? labels
              : { inherit: a.group ? '沿用組織設定|Use group' : '沿用個人設定|Use personal preference', ...labels }
          }
        />
        <Select
          l="暫時靜音|Temporary mute"
          v={timed ? 'active' : 'off'}
          opts={{off:'關閉|Off',...(timed ? {active:L('到 |Until ') + deadline} : {}),'15m':'15 分鐘|15 minutes','1h':'1 小時|1 hour','3h':'3 小時|3 hours','8h':'8 小時|8 hours','24h':'24 小時|24 hours'}}
          on={value=>value!=='active' && pref({[muteKey]:value==='off'?0:Date.now()+({'15m':900000,'1h':3600000,'3h':10800000,'8h':28800000,'24h':86400000}[value]||0)})}
        />
        {timed && <p className="muteDeadline"><I n="clock" z={16}/>{L('暫時靜音至 |Muted until ')}{deadline}{(mute || stored==='none') && <span>{L('；永久靜音仍會保留。|; permanent mute remains enabled.')}</span>}</p>}
        <div className="previewOptions">
        <Toggle
          l="隱藏預覽|Hide previews"
          v={isHidden}
          on={(v) => pref({ [hide]: v })}
        />
        <div className="previewLine line">
          <Avatar a={self ? me : a} size={36} />
          <div className="flex">
            <b>{a.name}</b>
            <small>
              {L(
                isHidden || a.semi
                  ? '已隱藏預覽|Preview hidden'
                  : '範例 · 下午兩點見|Example · See you at two',
              )}
            </small>
          </div>
          <I n={mode === 'none' ? 'bell-off' : 'bell'} />
        </div>
        </div>
        <h4>
          {L(
            self
              ? '依對話調整|Conversation overrides'
              : '目前生效與來源|Effective preference & source',
          )}
        </h4>
        {self ? (
          <>
            <div className="noticeTable">
              <div className="noticeLabels" aria-hidden><span>{L('對象|Conversation')}</span>
                <span>{L('接收通知|Notifications')}</span><span>{L('清單預覽|Preview')}</span></div>
              {s.list.map((v) => {
                const level = 'notice:' + v.id,
                  hidden = 'hide:' + v.id;
                // Show what inheritance would do even while editing an override.
                const base = delivery(p,s.me,{id:v.group || s.me});
                const source = L(v.group ? '組織|Group' : '個人|Personal');
                const inherited = { inherit: source + ' · ' + L({
                  all:'全部|All', mentions:'提及|Mentions', none:'靜音|Muted'
                }[base.mode]) };
                const effective = delivery(p,s.me,v);
                const concealed = v.semi || effective.hidden;
                return (
                  <div className="noticeEntry" key={v.id}
                    data-mode={effective.mode} data-hidden={concealed}>

                    <Avatar a={v} hidePresence size={32} />
                    <span className="flex cut">
                      <span className="noticeName"><span className="cut">{v.name}</span>
                        {effective.mode === 'none' && <I n="bell-off" z={15}/>}
                        {concealed && <I n="eye-off" z={15}/>}
                      </span>
                      {Number(p['muteUntil:'+v.id])>Date.now() ? <small className="cut">{L('暫時靜音至 |Muted until ')}{new Date(p['muteUntil:'+v.id]).toLocaleTimeString(p.lang==='en'?'en-US':'zh-TW',{hour:'2-digit',minute:'2-digit'})}</small> : v.group && (
                        <small className="cut">{get(v.group)?.name}</small>
                      )}
                    </span>
                    <select
                      aria-label={v.name + ' · ' + L('接收通知|Notifications')}
                      value={
                        p.muted?.includes(v.id) ? 'none' : p[level] || 'inherit'
                      }
                      onChange={(e) =>
                        pref({
                          [level]:
                            e.target.value === 'inherit'
                              ? null
                              : e.target.value,
                          ['muteUntil:' + v.id]: 0,
                          muted: (p.muted || []).filter((id) => id !== v.id),
                        })
                      }
                    >
                      {Object.entries({ ...inherited, ...labels }).map(
                        ([id, label]) => (
                          <option key={id} value={id}>
                            {L(label)}
                          </option>
                        ),
                      )}
                    </select>
                    <select
                      aria-label={v.name + ' · ' + L('清單預覽|Preview')}
                      value={
                        p[hidden] == null
                          ? 'inherit'
                          : p[hidden]
                            ? 'hide'
                            : 'show'
                      }
                      onChange={(e) =>
                        pref({
                          [hidden]:
                            e.target.value === 'inherit'
                              ? null
                              : e.target.value === 'hide',
                        })
                      }
                    >
                      <option value="inherit">
                        {v.semi ? L('限制預覽|Restricted') : source + ' · ' + L(base.hidden ? '隱藏|Hide' : '顯示|Show')}
                      </option>
                      <option value="show">{L(v.semi ? '仍須遮蔽|Restricted' : '顯示預覽|Show preview')}</option>
                      <option value="hide">{L('隱藏預覽|Hide preview')}</option>
                    </select>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="effectiveNotice">
              <I n={mode==='none'?'bell-off':'bell'} z={18}/>
              <div><b>{L(labels[mode])}</b><small>{L(a.semi || isHidden ? '預覽隱藏|Preview hidden' : '預覽顯示|Preview shown')}
              {' · '}{L('來源：|From: ')}{stored!=='inherit' || mute || timed ? a.name :
                a.group && (p['notice:'+a.group] || p.muted?.includes(a.group) || Number(p['muteUntil:'+a.group])>Date.now()) ?
                get(a.group)?.name : L('個人設定|Personal settings')}</small></div>
              {timed && <span className="noticeTime">{deadline}</span>}
            </div>
            <Row
              n="refresh-cw"
              l="還原繼承設定|Restore inherited preferences"
              on={() =>
                ask('還原繼承設定？|Restore inherited preferences?', a.name, () =>
                  pref({
                    [key]: null,
                    [hide]: null,
                    [muteKey]: 0,
                    muted: (p.muted || []).filter((id) => id !== a.id),
                  }),
                )
              }
            />
          </>
        )}
      </>
    );
  }
  if (k === 'storage')
    return (
      <>
        <fieldset className="sheetFields" disabled={!u.editor || u.editor.busy}>
          {toggle('hidePictures', '只顯示圖片名稱|Only show image names')}
        </fieldset>
        <Row
          l="本機文字草稿|Local drafts"
          end={String(s.list.filter((v) => p['draft:' + v.id]).length)}
        />
        {s.list
          .filter((v) => p['draft:' + v.id])
          .map((v) => (
            <Row key={v.id} n="pencil" l={v.name} on={() => go(v.id)} />
          ))}
        <h4>{L('待傳送附件|Staged attachments')}</h4>
        <Row
          l="尚未傳送|Not sent"
          end={String(
            [...u.queues.values()].reduce((n, q) => n + q.files.length, 0),
          )}
        />
        {[...u.queues.values()].map(
          (q) =>
            get(q.r) && (
              <Row
                key={q.r}
                l={get(q.r).name}
                n="file"
                end={String(q.files.length)}
                on={() => go(q.r)}
              />
            ),
        )}
        <h4>{L('下載與清理|Downloads & cleanup')}</h4>
        {import.meta.env.MODE === 'isolated' && <Transfer />}
        <Row l="檔案下載|Downloads" end="手動確認|Manual" />
        <Row
          l="清除本機草稿|Clear local drafts"
          danger
          on={() =>
            ask(
              '清除草稿|Clear drafts',
              '清除這個帳號所有對話的文字草稿。|Remove drafts from all your conversations.',
              () =>
                submit('prefer', {
                  diff: Object.fromEntries(
                    Object.keys(s.prefs)
                      .filter((k) => k.startsWith('draft:'))
                      .map((k) => [k, '']),
                  ),
                }),
              '清除草稿|Clear drafts',
              true,
            )
          }
        />
      </>
    );
  if (k === 'connection')
    return (
      <>
        <Connection />
        <Row n="clock" l="待處理訊息|Pending" end={String(u.out.length)} />
        <Row
          n="circle-alert"
          l="需要重試|Needs retry"
          end={String(u.out.filter((o) => o.state === 'failed').length)}
        />
        <Row
          n="clock"
          l="結果待核對|Needs reconciliation"
          end={String(
            u.out.filter(
              (o) => o.state === 'unknown' || o.state === 'uncertain',
            ).length,
          )}
        />
        {[...new Set(u.out.map((o) => o.r))].map(
          (r) =>
            get(r) && (
              <Row
                key={r}
                l={get(r).name}
                n="message-square"
                end={String(u.out.filter((o) => o.r === r).length)}
                on={() => go(r)}
              />
            ),
        )}
        <h4>{L('工作階段|Session')}</h4>
        <Row
          n="wifi"
          l="工作階段連線|Workspace connection"
          end={s.online ? '本機工作階段|Local session' : '離線|Offline'}
        />
        {import.meta.env.MODE === 'isolated' && (
          <Row
            n="server-cog"
            l="隔離儲存狀態|Isolated storage"
            end={
              s.online
                ? {
                    standard: '標準 · 本機儲存|Standard · local storage',
                    hardened:
                      '等候獨立檢查點|Waiting for independent checkpoint',
                    recovery: '復原凍結|Recovery freeze',
                  }[client.owner.getSnapshot().faults.ssr] ||
                  '無法核對|Unverified'
                : '離線 · 無法核對|Offline · unverified'
            }
          />
        )}
        <Row
          n="refresh-cw"
          l="重新檢查|Check again"
          on={() =>
            toast(
              client.snapshot().online
                ? '本機可用|Available locally'
                : '目前離線|Offline',
            )
          }
        />
      </>
    );
  return (
    <>
      <div className="identity">
        <I n="monitor" z={28}/><div><h3>EpoCanvas Web</h3>
        <small>{L(import.meta.env.MODE==='isolated'?'隔離測試版 · 合成資料|Isolated test build · Synthetic data':'整合測試版|Integration test build')}</small></div>
      </div>
      <Row n="info" l="介面版本|Interface release" end="R2.1226" />
      <h4>{L('使用範圍與授權|Scope and licensing')}</h4>
      <p className="policyNote">{L('測試環境 · 無正式發行資格|Test environment · Not qualified for release')}</p>
      <details className="attribution"><summary>{L('圖示授權|Icon licenses')} · Lucide</summary><p>{license}</p></details>
    </>
  );
}
import license from './icons/LICENSE-Lucide.txt?raw';

function IdentityFields({ a, self = false }) {
  const e = u.editor,
    current = { ...a, ...e?.diff };
  return (
    <div className="identityLayout">
    <fieldset className="sheetFields identityFields" disabled={!e || e.busy}>
      {['name', 'bio', ...(self ? ['emoji'] : [])].map((key, i) => {
        const Field=key==='bio'?'textarea':'input', max=[66,500,8][i];
        const value=current[key]||'';
        return <label className={'field identity-'+key} key={key}>
          <span>{L(['名稱|Name','簡介|Bio','狀態 Emoji|Status emoji'][i])}
            <small className={value.length>max?'danger':''}>{value.length} / {max}</small></span>
          <Field name={key} rows={key==='bio'?4:undefined}
            maxLength={max} value={value}
            onChange={ev=>stage({[key]:ev.target.value.slice(0,max)},a)}/>
        </label>;
      })}
      {(self || a.canIcon) && e && (
        <details>
          <summary>
            {L(self ? '變更個人頭像|Profile photo' : '自訂圖示|Customize icon')}
          </summary>
          <Avatar a={current} hidePresence size={50} />
          <Crop
            a={a}
            save={(icon) => {
              stage({ icon: icon || '' }, a);
              return Promise.resolve();
            }}
          />
        </details>
      )}
    </fieldset>
    <aside className="identityProof">
      <small>{L('資料預覽|Profile preview')}</small>
      <Avatar a={current} hidePresence size={64} />
      <strong>{current.name} {current.emoji}</strong>
      {current.bio&&<p>{current.bio}</p>}
    </aside></div>
  );
}
function Toolbar({ type, a }) {
  const key = sheetKey(),
    e = u.editor,
    stored = readSheet(),
    doc = e || stored,
    dirty = !!Object.keys(doc?.diff || {}).length;
  const source = type === 'prefer' ? s.prefs : type === 'policy' ? a.policy : a;
  const stale =
    dirty &&
    (doc.type !== type ||
      (doc.version !== undefined && doc.version !== a.version) ||
      Object.keys(doc.diff).some(
        (k) => (JSON.stringify(source[k]) ?? 'undefined') !== doc.before[k],
      ));
  // Never silently replay an old policy. Re-open only if all touched fields still match.
  const safeReview =
    stale &&
    type === doc.type &&
    ['rename', 'policy'].includes(type) &&
    a.admin &&
    Object.keys(doc.diff).every(
      (k) => (JSON.stringify(source[k]) ?? 'undefined') === doc.before[k],
    );
  function reviewDraft() {
    if (!safeReview || !matchesSheet(doc) || !get(a.id)?.admin) return;
    const next = { ...readSheet(key), version: a.version };
    if (stash(next)) set({ editor: next, inline: null });
  }
  function discard() {
    if (e && !e.failed && !matchesSheet(e)) {
      set({ editor: null, inline: null });
      return toast('已保留其他分頁的草稿|Other tab’s draft preserved');
    }
    if (stash({ key, diff: {} })) set({ editor: null, inline: null });
  }
  async function save() {
    if (!dirty || stale || !e || e.busy) return;
    if (['profile', 'rename'].includes(type) && !(e.diff.name ?? a.name).trim())
      return toast('請填寫名稱|Enter a name');
    if ((e.diff.name?.length || 0)>66 || (e.diff.bio?.length || 0)>500)
      return toast('請縮短名稱或簡介|Shorten your name or bio');
    if(e.diff.tags){
      const tags=e.diff.tags, invalid=tags.findIndex((_,i)=>invalidTag(tags,i));
      if(invalid>=0){
        const row=document.querySelectorAll('.tagEditor')[invalid]
        if(row){row.open=true;row.querySelector('input').focus()}
        return;
      }
    }
    const payload =
      type === 'profile' || type === 'rename'
        ? {
            name: a.name,
            bio: a.bio,
            ...(type === 'profile' ? { emoji: a.emoji } : {}),
            ...e.diff,
          }
        : { diff: e.diff.tags ? {...e.diff,tags:e.diff.tags.map(t=>({...t,name:t.name.trim()}))} : e.diff };
    const raw = JSON.stringify(readSheet(key));
    if (!matchesSheet(e))
      return toast('草稿已變更，請重新開啟|Draft changed. Reopen settings');
    set({ editor: { ...e, busy: true } });
    try {
      if (type === 'role') {
        await submit('role', { roles: e.diff.roles }, a.id, e.version);
        const copied = Object.fromEntries(
          Object.entries(e.diff.copies || {}).flatMap(([dest, src]) =>
            e.diff.roles.some((r) => r.id === dest)
              ? Object.entries(a.policy)
                  .filter(([k]) => k.startsWith(src + ':'))
                  .map(([k, v]) => [k.replace(src + ':', dest + ':'), v])
              : [],
          ),
        );
        if (Object.keys(copied).length)
          try {
            await submit('policy', { diff: copied }, a.id, get(a.id).version);
          } catch {
            throw new Error('partial');
          }
      } else if (type === 'rename' && 'icon' in e.diff) {
        if (!a.canIcon) throw Error('denied');
        if ('name' in e.diff || 'bio' in e.diff) {
          await submit(
            'rename',
            { name: payload.name, bio: payload.bio },
            a.id,
            e.version,
          );
          try {
            await submit(
              'icon',
              { icon: e.diff.icon },
              a.id,
              get(a.id).version,
            );
          } catch {
            throw Error('partialIcon');
          }
        } else await submit('icon', { icon: e.diff.icon }, a.id, e.version);
      } else await submit(type, payload, a.id, e.version);
      if(type==='prefer' && e.diff.tags && !payload.diff.tags.some(t=>t.name===u.tag)) u.tag='';
      if (JSON.stringify(readSheet(key)) === raw) stash({ key, diff: {} });
      if (u.editor?.key === key) set({ editor: null, inline: null });
      toast('已儲存|Saved');
    } catch (err) {
      if (u.editor?.key === key) set({ editor: e });
      error(err);
    }
  }
  return (
    <div className="sheetBar" role="group" aria-label={L("頁面編輯|Page editing")} data-edit={!!e} data-dirty={dirty}>
      <span role="status">
        <I n={e ? 'pencil' : 'lock-keyhole'} z={15} />
        {L(
          stale
            ? safeReview
              ? '版本變更 · 已編輯欄位無衝突|New version · edited fields unchanged'
              : '版本已變更，請捨棄過期草稿|Stale draft. Discard to reload'
            : e?.failed
              ? '草稿未寫入|Draft not stored'
              : dirty
                ? s.coverEditing
                  ? '本機草稿 · 未套用|Local draft · not applied'
                  : '工作階段草稿|Session draft'
                : e
                  ? '編輯中|Editing'
                  : '檢視中|Read only',
        )}
      </span>
      {(e || dirty) && (
        <button disabled={e?.busy} onClick={discard}>
          {L(dirty ? '捨棄草稿|Discard' : '取消|Cancel')}
        </button>
      )}
      {safeReview && (
        <button disabled={e?.busy} className="action" onClick={reviewDraft}>
          {L('重新核對草稿|Review draft')}
        </button>
      )}
      {!e && !stale && (
        <button
          className="action"
          onClick={() =>
            set({
              editor: dirty
                ? stored
                : {
                    key,
                    type,
                    diff: {},
                    before: {},
                    version: ['rename', 'policy', 'role'].includes(type)
                      ? a.version
                      : undefined,
                  },
            })
          }
        >
          {L(dirty ? '繼續編輯|Resume editing' : '編輯|Edit')}
        </button>
      )}
      <button
        className="primary"
        disabled={!e || e.busy || !dirty || stale}
        onClick={save}
      >
        {L('儲存|Save')}
      </button>
    </div>
  );
}
function measureHeading(el) {
  if (!el) return;
  const measure=()=>el.closest('.scroll').style.setProperty('--heading-height',el.offsetHeight+'px')
  measure()
  const observer=new ResizeObserver(measure)
  observer.observe(el)
  return ()=>observer.disconnect()
}
function MemberTools({a}){
  const [cmd,setCmd]=useState('');
  const [ran,run]=useState('');
  const {enabled,mentions,role}=a.localHelp;
  const ordered=s.list.filter(v=>v.group===a.id);
  const rank=id=>a.policy.order?.indexOf(id)??-1;
  if(a.policy.order) ordered.sort((l,r)=>rank(l.id)-rank(r.id));
  return <>
    <Row l="成員等級|Member level" end={String(a.power)}/>
    {role && <Row l="首要角色|Primary role" end={role}/>}
    <h4>{L('本機指令|Local commands')}</h4>
    <form className="localHelp line" onSubmit={e=>{e.preventDefault();run(cmd.trim())}}>
      <input aria-label={L('本機指令|Local command')} placeholder={mentions?'@Epo /help':'/help'} value={cmd}
        onChange={e=>{setCmd(e.target.value);run('')}}/>
      <button type="submit" className="action">{L('執行|Run')}</button>
    </form>
    {ran && <p role="status" className="policyNote">{!enabled?L('此處已停用應用指令|Commands disabled'):
      mentions && !ran.startsWith('@Epo ')?L('請直接提及 @Epo|Mention @Epo first'):
      /^(?:@Epo )?\/help$/.test(ran)?a.name+' · '+L('可用設定|Available settings')+' · '+['members','notice','shared'].map(k=>L(sections[k][1])).join(' / '):
      L('未知指令|Unknown command')}</p>}
    {!!ordered.length && <><h4>{L('可見頻道|Visible channels')}</h4>
      {ordered.map(v=><Row key={v.id} l={v.name} end={v.space} n="channel" on={()=>go(v.id)}/>)}</>}
  </>;
}
export function Settings() {
  const self = u.scopeKey === 'self',
    a = self ? me : get(u.scopeKey),
    kind = self ? 'self' : a?.kind,
    k = u.section,
    sc = L(types[kind]);
  // The keyed sheet unmounts when switching from Members to Permissions.
  const permissionTarget = useRef(null);
  const [settingsQuery, setSettingsQuery] = useState('');
  useEffect(()=>setSettingsQuery(''),[u.scopeKey]);
  const nav = (section, member) => {
    const fn = () => {
      permissionTarget.current = section === 'rights' && member ? {id:a.id, member} : null;
      set({ section, mobile: 'body' });
    };
    if (u.guard) u.guard(fn);
    else fn();
  };
  const exit = () => {
    if (u.guard) return u.guard();
    set({ stage: 'home', mobile: u.prior });
  };
  if (!a) return <button onClick={exit}>{L('返回|Back')}</button>;
  const cats = self
    ? ['info','contacts','privacy','security','chat','notice','audio','record','appearance','language','storage','connection','about']
    : kind === 'chat'
      ? ['info', 'chat', 'notice', 'shared']
      : [
          'info',
          'members',
          ...(a.admin
            ? [
                'roles',
                'rights',
                'invite',
                ...(kind === 'group' ? ['spaces'] : ['policy']),
                'apps',
                'audit',
              ]
            : ['rights']),
          ...(kind === 'group' ? [] : ['chat', 'shared']),
          'notice',
          'exit',
        ];
  const form =
    k === 'info'
      ? self
        ? 'profile'
        : a.admin && kind !== 'chat'
          ? 'rename'
          : kind === 'chat'
            ? 'prefer'
            : null
      : k === 'notice' || k === 'chat' ||
          (self &&
            [
              'privacy',
              'appearance',
              'audio',
              'chat',
              'record',
              'language',
              'storage',
            ].includes(k))
        ? 'prefer'
        : a.admin && k === 'roles'
          ? 'role'
          : a.admin && ['policy', 'apps', 'invite', 'spaces'].includes(k)
            ? 'policy'
            : null;
  function details() {
    if (k === 'notice' || k === 'chat' || self) return <Personal k={k} a={a} />;
    if (k === 'shared') return shared(a);
    if (k === 'exit')
      return (
        <>
          <div className="identity">
            <Avatar a={a} size={56} />
            <div>
              <h3>{a.name}</h3>
              <small>{L(types[a.kind])}</small>
            </div>
          </div>
          <Row n="user-round" l="目前帳號|Current account" end={me.name} />
          <Row
            n="contact"
            l="目前身分|Current role"
            end={a.admin ? '管理員|Administrator' : '成員|Member'}
          />
          {a.kind === 'group' && (
            <Row
              n="channel"
              l="可見頻道|Visible channels"
              end={String(s.list.filter((v) => v.group === a.id).length)}
            />
          )}
          <p className="riskNote">
            <I n="circle-alert" z={18} />
            {L(
              '離開後將無法存取此處的內容。唯一管理員需先移交管理權。|Access will end. Sole owners must transfer authority first.',
            )}
          </p>
          <button
            className="red"
            onClick={() =>
              ask(
                '確認退出|Leave',
                a.name,
                async () => {
                  await submit('leave', {}, a.id);
                  go(s.list[0]?.id);
                },
                '退出|Leave',
                true,
              )
            }
          >
            {L('退出|Leave')}
          </button>
        </>
      );
    if (k === 'info')
      return (
        <>
          {(!a.admin || a.kind==='chat') && <div className="identity">
            <Avatar a={a} size={70} />
            <div>
              <h3>{a.name}</h3>
              <p>{a.bio}</p>
            </div>
          </div>}
          {a.kind === 'channel' && <div className="channelPurpose">
            <I n={({text:'message-square',voice:'headphones',forum:'messages-square',notice:'megaphone',event:'calendar-days'})[channelKind(a)]} z={20}/>
            <div><b>{L(({text:'文字頻道|Text channel',voice:'音視頻道|Voice & video channel',forum:'論壇頻道|Forum channel',notice:'公告頻道|Announcement channel',event:'活動頻道|Event channel'})[channelKind(a)])}</b>
              <p>{L(({text:'供文字、檔案與引用交流；通話功能放在音視頻道。|For messages, files and replies. Calls belong in voice and video channels.',voice:'先選擇空閒房間進入通話；歷史內容僅向曾參與的人開放。|Choose an available room to join a call. History is only available to participants.',forum:'以 Gesture 整理主題，使用 SubGesture 和 Boost 展開討論。|Organize topics as Gestures and discuss them with SubGestures and Boosts.',notice:'公告由具發佈權限的管理者建立；留言在連結的討論中保留。|Authorized publishers create announcements. Comments stay in the linked discussion.',event:'設定活動時間與互動方式，開始後便可進入活動房間。|Choose an event time and interaction mode, then join its room when it starts.'})[channelKind(a)])}</p>
            </div>
          </div>}
          {a.kind === 'chat' ? (
            relation(a, true)
          ) : (
            <>
              {a.admin && <IdentityFields a={a} />}
              {!a.admin && a.localHelp && <MemberTools key={a.id} a={a}/>}
              <h4>{L('存取範圍|Access')}</h4>
              {a.group && (
                <Row
                  n="blocks"
                  l="所屬組織|Organization"
                  end={get(a.group)?.name}
                />
              )}
              {a.space && <Row n="space" l="空間|Space" end={a.space} />}
              <Row
                n="users-round"
                l="成員|Members"
                end={String(a.members.length)}
                on={() => nav('members')}
              />
              <Row
                n="sliders-horizontal"
                l="目前權限|My permissions"
                end={a.admin ? '管理員|Administrator' : '成員|Member'}
                on={() => nav('rights')}
              />
              {a.kind === 'group' ? (
                <p>
                  {L(
                    '組織角色不授予頻道閱讀權。|Group roles do not grant channel access.',
                  )}
                </p>
              ) : (
                <Row
                  n="lock-keyhole"
                  l="內容模式|Content mode"
                  end={
                    a.semi
                      ? '伺服器可讀|Server readable'
                      : a.kind === 'channel' &&
                          import.meta.env.MODE === 'isolated'
                        ? '群組加密模式 · 模擬|Group E2EE mode · simulated'
                        : '限成員|Members'
                  }
                />
              )}
            </>
          )}
        </>
      );
    const target=permissionTarget.current;
    return <Governance k={k} nav={nav} a={a} initial={target?.id===a.id ? target.member : 'default'} />;
  }
  return (
    <>
      <aside className="settings settingsRefinedNav">
        <header>
          <B n="arrow-left" l="返回|Back" on={exit} />
          <h3>{sc}</h3>
        </header>
        <div className="line idbox">
          <Avatar a={a} />
          <div className="cut">
            <b>{a.name}</b>
            <small>{a.group ? get(a.group)?.name : self ? 'Web' : sc}</small>
          </div>
        </div>
        <label className="settingsSearch">
          <I n="search" z={17}/>
          <input type="search" aria-label={L('搜尋設定|Search settings')} placeholder={L('搜尋設定|Search settings')}
            value={settingsQuery} onChange={e=>setSettingsQuery(e.target.value)} />
          {settingsQuery && <B n="x" l="清除搜尋|Clear search" on={()=>setSettingsQuery('')} />}
        </label>
        <div className="scroll flex settingsNavList">
          {cats.filter(v=>!settingsQuery.trim() || (sections[v][1]+' '+settingKeywords[v]).toLocaleLowerCase().includes(settingsQuery.trim().toLocaleLowerCase())).map((v) => {
            const groupTitle = (
              self
                ? {
                    info: '個人與安全|Identity & security',
                    chat: '通訊|Communication',
                    appearance: '介面與輔助功能|Interface & accessibility',
                    storage: '資料與系統|Data & system',
                  }
                : {
                    info: '基本設定|Overview',
                    roles: '存取與管理|Access & management',
                    chat: '對話偏好|Conversation preferences',
                    shared: kind==='chat' ? '內容|Content' : undefined,
                    notice: kind==='group' ? '我的通知|My notifications' : undefined,
                    exit: '帳號操作|Account actions',
                  }
            )[v];
            return (
              <React.Fragment key={v}>
                {groupTitle && <h4 className="navSection">{L(groupTitle)}</h4>}
                <button
                  aria-current={v === k ? 'page' : undefined}
                  key={v}
                  className={
                    'row ' +
                    (v === k ? 'selected' : '') +
                    (v === 'exit' ? ' danger' : '')
                  }
                  onClick={() => nav(v)}
                >
                  <I n={sections[v][0]} z={18} />
                  <span>{v === 'info' && !self
                    ? L('基本資料|Details')
                    : v==='chat' && !self ? L('輸入方式與草稿|Typing & drafts') : L(sections[v][1])}</span>
                </button>
              </React.Fragment>
            );
          })}
          {settingsQuery && !cats.some(v=>(sections[v][1]+' '+settingKeywords[v]).toLocaleLowerCase().includes(settingsQuery.trim().toLocaleLowerCase())) &&
            <p className="settingsEmpty">{L('沒有相符的設定，試試「通知」、「權限」或「輸入」。|No matching settings. Try notifications, permissions or typing.')}</p>}
        </div>
        <Dock settings />
      </aside>
      <main className="preferences settingsRefined">
        <header>
          <B
            c="mobile"
            n="arrow-left"
            l="返回|Back"
            on={() =>
              u.guard
                ? u.guard(() => set({ mobile: 'nav' }))
                : set({ mobile: 'nav' })
            }
          />
          <span className="flex">
            {a.group ? get(a.group)?.name + ' / ' : ''}
            {a.name} · {sc}
          </span>
          {u.call && (
            <button
              className="mobile"
              onClick={() => {
                exit();
              }}
            >
              {L('通話|Call')}
            </button>
          )}
          <B n="x" l="關閉設定|Close settings" on={exit} />
        </header>
        <section className="scroll flex" key={sheetKey()}>
          <div className="page settingsPage" data-section={k} data-scope={kind}>
            <div className="sheetHeading" ref={measureHeading}>
              <h2>
                {!self && k === 'info'
                  ? L('基本資料|Details')
                  : k==='chat' && !self ? L('輸入方式與草稿|Typing & drafts') : L(sections[k][1])}
              </h2>
              {k === 'rights' && <div id="accessTools" />}
              {form && <Toolbar type={form} a={a} />}
            </div>
            {u.loseTarget===a?.id && <div className={'statusStrip '+(a.admin?'attention':'urgent')} role="status"><I n="shield-alert"/><div><b>{L(a.admin?'編輯時失權|Loss of access during editing':'管理權限已撤銷|Management access removed')}</b>
              <span>{L(a.admin?'試著編輯名稱並儲存。隔離服務會在寫入前撤銷管理權，變更將不會生效。|Edit the name and save. Access will expire before the write.':'原變更未寫入。請向管理員重新申請權限。|Changes were not saved. Request access again.')}</span></div></div>}
            {settingDescriptions[k] && <p className="settingsLead">{L(k==='chat' && !self ? '只調整這個對話的送出方式；其他對話仍沿用個人設定。|Change sending behavior for this conversation only. Other conversations keep your personal preference.' : settingDescriptions[k])}</p>}
            {k !== 'appearance' && (
              <h4 className="sectionName">
                {L(
                  {
                    info: self ? '帳號識別|Identity' : kind==='chat' ? '個人資料與備註|Profile & private note' : '名稱與身分|Identity',
                    contacts: '聯絡關係|Your connections',
                    privacy: '可見範圍與個別規則|Audience & exceptions',
                    security: '目前工作階段|Current session',
                    chat: '輸入與送出|Typing & sending',
                    record: '時間線顯示|Timeline',
                    notice: '接收與預覽|Delivery and previews',
                    audio: '輸入與輸出|Input & output',
                    language: '顯示語言|Display language',
                    storage: '媒體與本機資料|Media and storage',
                    connection: '傳送佇列|Outbox',
                    about: '版本與授權|Release and licenses',
                    rights: '授權對象與範圍|Scope & subject',
                    roles: '角色與優先順序|Role hierarchy',
                    members: '成員與身分|Membership',
                    apps: '可用整合|Integrations',
                    invite: '加入方式|Joining',
                    audit: '管理變更|Changes',
                    spaces: '排序與引用|Order and references',
                    policy: '發言與內容規則|Posting rules',
                    shared: '檔案與連結|Files and links',
                    exit: '離開前確認|Before leaving',
                  }[k],
                )}
              </h4>
            )}
            {form && !['info', 'storage', 'chat'].includes(k) ? (
              <fieldset
                className="sheetFields"
                disabled={!u.editor || u.editor.busy}
              >
                {details()}
              </fieldset>
            ) : (
              details()
            )}
            {u.inline && <Modal inline m={u.inline} />}
          </div>
        </section>
      </main>
    </>
  );
}
