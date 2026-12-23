import { delivery } from './delivery';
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
  chat: ['message-square', '聊天與輸入|Chats & typing'],
  record: ['history', '訊息操作與記錄|Message actions'],
  notice: ['bell', '通知|Notifications'],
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
          <Personal k="notice" a={a} />
        </fieldset>
      ) : (
        <Row
          l="私人備註|Private note"
          n="sticky-note"
          sub={p['note:' + a.id] && <>{p['note:' + a.id]}</>}
          on={() =>
            dialog(
              '私人備註|Private note',
              input(
                '只有你看得見|Only visible to you',
                'note',
                p['note:' + a.id],
                { required: false },
              ),
              '儲存|Save',
              (d) => pref({ ['note:' + a.id]: d.note }),
            )
          }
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
        <h4>{L('誰可以查看或聯絡我|Visibility and contact')}</h4>
        {privacy.map((key, i) => {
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
            <section className="audience" key={key}>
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
              <details>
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
          );
        })}
      </>
    );
  if (k === 'info')
    return (
      <>
        <div className="identity">
          <Avatar a={me} size={72} />
          <div>
            <h3>
              {me.name} {me.emoji}
            </h3>
            <p>{me.bio}</p>
          </div>
        </div>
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
        <div className="bar">
          {p.record === 'icon' && <I n="undo-2" />}14:20 {me.name}{' '}
          {L('撤回了一條訊息|recalled a message')}
        </div>
        <div className="bar">
          {p.record === 'icon' && <I n="trash-2" />}14:24 {me.name}{' '}
          {L('刪除了一條訊息|deleted a message')}
        </div>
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
        <h4>{L('移除後的時間線|After local removal')}</h4>
        <Row n="history" l="在這台裝置|On this device" end="保留操作記錄|Removal event"/>
        <Row n="user-round" l="對方的對話|Other participants"
          end={p.notifyRemoval ? '原訊息和移除記錄|Original and removal event' : '只保留原訊息|Original only'}/>
      </>
    );
  if (k === 'chat')
    return (
      <>
        <TagRows />
        <h4>{L('輸入與快捷鍵|Input & shortcuts')}</h4>
        {toggle(
          'newline',
          'Enter 換行|Enter adds a line',
          'Ctrl / ⌘ + Enter 送出|Ctrl / ⌘ + Enter to send',
        )}
        {toggle('hidePictures', '收合圖片|Collapse pictures')}
        <div className="shortcutSample" aria-live="polite">
          <span>{L('送出訊息|Send message')}</span><kbd>{p.newline?'Ctrl / ⌘ + Enter':'Enter'}</kbd>
          <span>{L('插入換行|Insert line break')}</span><kbd>{p.newline?'Enter':'Shift + Enter'}</kbd>
        </div>
        <h4>{L('其他快捷鍵|More shortcuts')}</h4>
        <Row l="搜尋|Search" end="Ctrl / ⌘ + K" />
        <Row
          l="選取多則訊息|Select messages"
          end="長按或右鍵|Hold or right click"
        />
        <Row l="離開選取|Exit selection" end="Esc" />
        <Row l="訊息選單|Message menu" end="Shift + F10" />
      </>
    );
  if (k === 'notice') {
    const self = a.id === s.me;
    const key = 'notice:' + a.id,
      hide = 'hide:' + a.id;
    const stored = p[key] ?? (self ? 'all' : 'inherit');
    const {hidden:isHidden,mode} = delivery(p,s.me,a);
    const mute = p.muted?.includes(a.id);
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
              muted: (p.muted || []).filter((id) => id !== a.id),
            })
          }
          opts={
            self
              ? labels
              : { inherit: a.group ? '沿用組織設定|Use group' : '沿用個人設定|Use personal preference', ...labels }
          }
        />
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
              ? '個別設定|Conversation overrides'
              : '此處的偏好|Current preferences',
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
                      {v.group && (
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
            <Row
              l="目前接收範圍|Current delivery preference"
              end={labels[mode]}
            />
            <Row l="清單與提醒預覽|List and alert previews"
              end={a.semi || isHidden ? '已隱藏預覽|Preview hidden' : '顯示預覽|Show preview'}/>
            <Row l="通知來源|Delivery setting"
              end={stored!=='inherit' || mute ? a.name :
                a.group && (p['notice:'+a.group] || p.muted?.includes(a.group)) ?
                get(a.group)?.name : '個人設定|Personal settings'}/>
            <Row
              n="refresh-cw"
              l="還原個人偏好|Restore personal defaults"
              on={() =>
                ask('還原個人偏好？|Restore personal defaults?', a.name, () =>
                  pref({
                    [key]: null,
                    [hide]: null,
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
      <Row n="info" l="介面版本|Interface release" end="R2.1224a" />
      <Row
        n="globe"
        l="顯示語言|Language"
        end={p.lang === 'en' ? 'English' : '繁體中文'}
      />
      <h4>{L('目前顯示設定|Current display settings')}</h4>
      <Row l="色彩主題|Theme" end={({Sound:'淺色|Light',Dusk:'深色|Dark',System:'跟隨系統|System',Contrast:'高對比|High contrast'})[p.theme||'Sound']} />
      <Row l="文字大小|Text size" end={(p.size||100)+'%'} />
      <Row l="減少動態效果|Reduce motion" end={p.reduce?'開啟|On':'關閉|Off'} />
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
    <fieldset className="sheetFields identityFields" disabled={!e || e.busy}>
      {['name', 'bio', ...(self ? ['emoji'] : [])].map((key, i) => (
        <label className="field" key={key}>
          {L(['名稱|Name', '簡介|Bio', '狀態 Emoji|Status emoji'][i])}
          <input
            name={key}
            maxLength={[80, 240, 8][i]}
            value={current[key] || ''}
            onChange={(ev) => stage({ [key]: ev.target.value }, a)}
          />
        </label>
      ))}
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
    ? Object.keys(sections).slice(0, 13)
    : kind === 'chat'
      ? ['info', 'notice', 'shared']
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
          ...(kind === 'group' ? [] : ['shared']),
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
      : k === 'notice' ||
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
    if (k === 'notice' || self) return <Personal k={k} a={a} />;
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
          <div className="identity">
            <Avatar a={a} size={70} />
            <div>
              <h3>{a.name}</h3>
              <p>{a.bio}</p>
            </div>
          </div>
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
      <aside className="settings">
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
        <div className="scroll flex">
          {cats.map((v) => {
            const groupTitle = (
              self
                ? {
                    info: '個人與安全|Identity & security',
                    chat: '通訊|Communication',
                    appearance: '介面與系統|Interface & system',
                  }
                : {
                    info: '基本設定|Overview',
                    roles: '存取與管理|Access & management',
                    shared: '內容與偏好|Content & preferences',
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
                  {v === 'info' && !self
                    ? L('基本資料|Details')
                    : L(sections[v][1])}
                </button>
              </React.Fragment>
            );
          })}
        </div>
        <Dock settings />
      </aside>
      <main className="preferences">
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
          <div className="page" data-section={k} data-scope={kind}>
            <div className="sheetHeading" ref={measureHeading}>
              <h2>
                {!self && k === 'info'
                  ? L('基本資料|Details')
                  : L(sections[k][1])}
              </h2>
              {k === 'rights' && <div id="accessTools" />}
              {form && <Toolbar type={form} a={a} />}
            </div>
            {k !== 'appearance' && (
              <h4 className="sectionName">
                {L(
                  {
                    info: self ? '帳號識別|Identity' : '名稱與身分|Identity',
                    contacts: '聯絡關係|Your connections',
                    privacy: '可見範圍與個別規則|Audience & exceptions',
                    security: '目前工作階段|Current session',
                    chat: '管理標籤|Manage tags',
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
            {form && !['info', 'storage'].includes(k) ? (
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
