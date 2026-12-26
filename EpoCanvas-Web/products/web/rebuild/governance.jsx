import { stage, readSheet, stash, sheetKey } from './ui';
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  client,
  s,
  u,
  p,
  x,
  me,
  who,
  get,
  set,
  L,
  Avatar,
  I,
  B,
  Row,
  Select,
  Toggle,
  menu,
  dialog,
  showInline,
  input,
  ask,
  pref,
  go,
  back,
  profile,
  settings,
  submit,
  status,
  stamp,
  up,
  close,
  toast,
  error,
} from './ui';
import { id } from './port';
import catalog from './permissions.json';
import { channelKind } from './channel-model';
const channelTypeDetails = {
  text: ['文字頻道|Text channel', '以訊息、檔案和引用交流，不提供音視通話。|Exchange messages, files and replies without voice or video calls.'],
  voice: ['音視頻道|Voice & video channel', '建立可獨立使用的通話房間；參與記錄僅向曾加入的人開放。|Use independent call rooms. Session history is only available to its participants.'],
  forum: ['論壇頻道|Forum channel', '以 Gesture 貼文為主題，搭配 SubGesture 回覆和 Boost 短回覆。|Organize topics as Gestures with SubGesture replies and short Boosts.'],
  notice: ['公告頻道|Announcement channel', '由具發佈權限的管理者發佈公告，留言連結至討論房間。|Authorized publishers post announcements; comments connect to a discussion room.'],
  event: ['活動頻道|Event channel', '安排立即或定時活動，開始後進入文字、通話、視訊或共看房間。|Schedule or start an event with a text, audio, video or watch room.'],
};
function NewChannelFields() {
  const [kind, choose] = useState('text');
  return <>
    {input('空間|Space', 'space')}
    {input('頻道名稱|Channel name', 'name')}
    <label className="field">{L('頻道類型|Channel type')}
      <select name="layout" aria-label={L('頻道類型|Channel type')} value={kind} onChange={e=>choose(e.target.value)}>
        {Object.entries(channelTypeDetails).map(([value,[label]])=><option key={value} value={value}>{L(label)}</option>)}
      </select>
    </label>
    <p className="fieldHint channelKindHint" aria-live="polite">{L(channelTypeDetails[kind][1])}</p>
  </>;
}
function wording(value) {
  if (value == null || value === 'null') return L('預設|Default');
  if (value === true || value === 'true') return L('允許|Allow');
  if (value === false || value === 'false') return L('禁止|Deny');
  return Number(value) > 1e11 ? stamp(+value) : String(value);
}
function detailLine(entry) {
  const [k, detail] = entry.split(' · ');
  const labels = {
    space: '移動頻道引用|Channel reference moved',
    order: '調整排序|Reordered',
    privacyProposal:
      '已記錄本機保密提案 · 模式未變更|Local privacy proposal recorded · mode unchanged',
    links: '調整邀請連結|Invitations changed',
    rules: '調整指令|Commands',
    hook: 'Webhook',
    level: '預設成員等級|Default member level',
    postLevel: '發言門檻|Post threshold',
    filter: '關鍵字過濾|Filter',
    words: '關鍵字|Keywords',
    approval: '加入審核|Join approval',
    pause: '暫停邀請|Invitations paused',
    commands: '應用指令|Commands',
    bot: '直接提及|Direct mentions',
    protect: '限制轉寄|Restrict forwarding',
    slow: '慢速模式|Slow mode',
  };
  if (!detail || ['links', 'rules', 'words', 'hook'].includes(k))
    return L(labels[k] || entry);
  const [sub, key] = k.split(':');
  const action = {
    mute: '禁言|Muted',
    unmute: '取消禁言|Unmuted',
    ban: '封鎖|Banned',
    kick: '移除|Removed',
    unban: '解除封鎖|Unbanned',
    approve: '批准|Approved',
    reject: '拒絕|Declined',
  };
  if (action[detail]) return memberName(k) + ' · ' + L(action[detail]);
  const title =
    labels[k] ||
    (sub === 'until'
      ? '例外期限|Duration'
      : sub === 'power'
        ? '成員等級|Level'
        : catalog.find((t) => t.key === key)?.label || k);
  return L(title) + ' · ' + detail.split(' → ').map(wording).join(' → ');
}
const memberName = (v) => who(v).name;
export function Permissions({ a, initial }) {
  const [anchor, mount] = useState(null);
  React.useLayoutEffect(() => {
    mount(document.getElementById('accessTools'));
  }, []);
  const [expanded, setExpanded] = useState('');
  const key = sheetKey() + ':rights';
  const legacy = key + ':' + a.version;
  const saved = a.admin && (readSheet(key) || readSheet(legacy));
  const active = () =>
    u.stage === 'settings' &&
    key === sheetKey() + ':rights' &&
    get(a.id)?.admin;
  const revision = useRef(JSON.stringify(readSheet(key)));
  const unchanged = () => revision.current === JSON.stringify(readSheet(key));
  function persist(diff, source) {
    if (!active() || !unchanged()) {
      toast('草稿已變更，請重新開啟|Draft changed. Reopen settings');
      return false;
    }
    const before = Object.fromEntries(
      Object.keys(diff).map((k) => [k, source.policy[k] ?? null]),
    );
    if (!stash({ key, diff, before, version: source.version })) return false;
    revision.current = JSON.stringify(readSheet(key));
    if (readSheet(legacy)) stash({ key: legacy, diff: {} });
    return true;
  }
  const [editing, edit] = useState(false);
  const [base, baseSet] = useState(() =>
      saved?.diff
        ? {
            ...a,
            version: saved.version,
            policy: { ...a.policy, ...saved.before },
          }
        : a,
    ),
    [draft, writeDraft] = useState(() => saved?.diff || {}),
    [full, mode] = useState(false),
    [subject, choose] = useState(initial || 'default'),
    [filter, query] = useState(''),
    [busy, spin] = useState(false);
  const group = a.kind === 'group',
    scoped = group
      ? catalog.filter((i) => i.scope !== 'chat' && i.scope !== 'channel')
      : catalog.filter(
          (i) =>
            i.scope === 'chat' ||
            (i.scope === 'channel' && a.kind === 'channel' && channelKind(a) === 'notice') ||
            (i.scope === 'all' &&
              ![
                'SEND_MESSAGES',
                'ATTACH_FILES',
                'SEND_POLLS',
                'PIN_MESSAGES',
                'SEND_VOICE_MESSAGES',
                'ADD_REACTIONS',
                'EMBED_LINKS',
              ].includes(i.key)),
        );
  const topics = scoped.map((i) => {
    const label =
      {
        VIEW_CHANNEL: group
          ? '檢視頻道目錄（僅已授權）|Browse accessible channels'
          : a.kind === 'room'
            ? '檢視房間|View room'
            : '檢視頻道|View channel',
        MANAGE_CHANNELS: group
          ? '管理頻道引用|Organize channel references'
          : a.kind === 'room'
            ? '編輯房間資料|Edit room'
            : '編輯頻道資料|Edit channel',
        MANAGE_ROLES: '管理此處角色|Manage local roles',
        KICK_MEMBERS: '移除成員|Remove members',
        MUTE_MEMBERS: '將參與者靜音|Mute participants',
        MOVE_MEMBERS: '移動會議參與者|Move participants',
        CONNECT: '加入語音會議|Join audio',
        STREAM: '開啟視訊與分享畫面|Video and sharing',
        PRIORITY_SPEAKER: '優先發言|Priority speaker',
        SEND_MESSAGES: '發布組織訊息|Post organization messages',
        SEND_POLLS: '建立組織投票|Create organization polls',
      }[i.key] || i.label;
    return { ...i, label };
  });
  const roles = Object.fromEntries(a.roles.map((m) => [m.id, m.name])),
    persons = Object.fromEntries(
      a.members.filter((k) => k !== s.me).map((k) => [k, memberName(k)]),
    );
  const subjects = {
    default: '預設成員|Default members',
    ...roles,
    ...persons,
  };
  const dirty = Object.keys(draft).length > 0;
  const store = editing ? { ...base.policy, ...draft } : a.policy,
    label = (k) =>
      L(
        k === 'postLevel'
          ? '發言門檻|Posting threshold'
          : k.startsWith('until:')
            ? '例外期限|Duration'
            : topics.find((t) => k.endsWith(':' + t.key))?.label ||
              '成員等級|Level',
      );
  const defaultOn = (k) => a.defaults?.[k] === true;
  const source = (obj, sub, k) =>
    a.roles.find((r) => r.members.includes(sub) && obj[r.id + ':' + k] != null);
  const fallback = (obj, sub, k) =>
    obj[source(obj, sub, k)?.id + ':' + k] ??
    obj['default:' + k] ??
    defaultOn(k);
  const flag = (k) => store[subject + ':' + k] ?? fallback(store, subject, k);
  function patch(obj) {
    if (u.inline) close();
    const next = { ...draft, ...obj };
    for (const [k, v] of Object.entries(next)) {
      if (
        k === 'postLevel' ||
        k === 'level' ||
        k.startsWith('power:') ||
        k.startsWith('until:')
      ) {
        if (v === base.policy[k]) delete next[k];
        continue;
      }
      // An explicit grant can currently equal the inherited rule.
      if ((base.policy[k] ?? null) === v) delete next[k];
    }
    change(next);
  }
  function change(diff) {
    if (persist(diff, base)) {
      writeDraft(diff);
      if (!Object.keys(diff).length) baseSet(a);
    }
  }
  function review() {
    if (!active() || !unchanged())
      return toast('草稿已變更，請重新開啟|Draft changed. Reopen settings');
    const edits = Object.entries(draft);
    dialog(
      '檢查變更|Review changes',
      <>
        <p>
          {a.name} · {edits.length} {L('項變更|changes')}
        </p>
        {edits.map(([k, v]) => (
          <Row
            key={k}
            l={label(k)}
            sub={subjects[k.split(':')[0]]}
            end={wording(base.policy[k]) + ' → ' + wording(v)}
          />
        ))}
        {a.kind === 'channel' && edits.some(([key,value]) => key.endsWith(':VIEW_CHANNEL') && value !== true) &&
          <p role="alert" className="riskNote"><I n="circle-alert" z={18}/>{L('變更檢視頻道權限後，受影響的成員可能會失去存取權，包括你自己。請先核對設定對象。|Changing channel visibility may remove access for affected members, including you. Check the selected subject before saving.')}</p>}
        {edits.some(([k]) =>
          topics.some(
            (t) => k.endsWith(':' + t.key) && t.cat.startsWith('高風險'),
          ),
        ) && (
          <p role="alert" className="riskNote">
            <I n="circle-alert" />
            {a.name} ·{' '}
            {L(
              '高風險權限可能讓成員更改他人權限。請核對以上每個對象與變更。|High risk. Members may change others’ access. Check each recipient and change.',
            )}
          </p>
        )}
        <div className="notice">
          {L(
            '變更可能限制成員發言或管理能力。不會授予其他頻道的閱讀權。|Changes affect this resource only. No access to other channels is granted.',
          )}
        </div>
      </>,
      '確認儲存|Save changes',
      async () => {
        spin(true);
        try {
          if (!active() || !unchanged()) throw Error('expired');
          await submit('policy', { diff: draft }, a.id, base.version);
          if (unchanged() && get(a.id)?.admin) {
            stash({ key, diff: {} });
            stash({ key: legacy, diff: {} });
            revision.current = JSON.stringify(readSheet(key));
          }
          if (!active()) return;
          writeDraft({});
          edit(false);
          baseSet(get(a.id));
          toast('已儲存|Saved');
        } catch (e) {
          if (!active()) return;
          if (e.message !== 'conflict') throw e;
          const fresh = get(a.id);
          dialog(
            '版本衝突|Version conflict',
            <>
              <p>{L('原值 ／ 目前 ／ 你的修改|Base / Current / Yours')}</p>
              {edits.map(([k, v]) => (
                <Row
                  key={k}
                  l={label(k)}
                  end={[base.policy[k] ?? '—', fresh.policy[k] ?? '—', v].join(
                    ' / ',
                  )}
                />
              ))}
              <Row
                n="refresh-cw"
                l="重新載入並放棄草稿|Reload and discard"
                on={() => {
                  change({});
                  baseSet(fresh);
                  close();
                }}
              />
            </>,
            '保留草稿並重核|Rebase draft',
            () => {
              if (!persist(draft, fresh)) return false;
              baseSet(fresh);
            },
          );
        } finally {
          spin(false);
        }
      },
    );
  }
  const access = (
    <details open={!a.admin}>
      <summary>
        {L('我在此處的權限|My access here')} · {a.name}
      </summary>
      <Row
        l="目前身分|My status"
        end={a.admin ? '管理員|Administrator' : '成員|Member'}
      />
      <Row l="成員等級|Member level" end={String(a.power)} />
      <Row
        l="檢視與閱讀|View and read"
        end={
          a.kind === 'group' ? '僅限組織目錄|Directory only' : '允許|Allowed'
        }
      />
      <Row
        l="發送訊息|Post messages"
        end={
          a.kind === 'group'
            ? '不適用|Not applicable'
            : a.canWrite
              ? '允許|Allowed'
              : '不允許|Denied'
        }
      />
      <Row
        l="檢視成員名單|View roster"
        end={a.members.length ? '允許|Allowed' : '未披露|Not disclosed'}
      />
      <Row
        l="成員管理|Manage members"
        end={a.admin ? '允許|Allowed' : '不允許|Denied'}
      />
      <Row
        l="政策管理|Manage policy"
        end={a.admin ? '允許|Allowed' : '不允許|Denied'}
      />
    </details>
  );
  if (!a.admin)
    return (
      <>
        {access}
        <p>
          {L('你沒有管理這個資源的權限。|You cannot manage this resource.')}
        </p>
      </>
    );
  if (!Object.hasOwn(subjects, subject)) return (
    <p role="alert" className="riskNote">{L('此設定對象已不可用。請重新選擇成員或角色。|This subject is no longer available. Choose a member or role again.')}</p>
  )
  const groups = [...new Set(topics.map((t) => t.cat))];
  return (
    <>
      {access}
      {anchor &&
        createPortal(
          <div className="sheetBar" data-edit={editing} data-dirty={dirty}>
            <span role="status">
              <I n={editing ? 'pencil' : 'lock-keyhole'} z={15} />
              {L(
                dirty && base.version !== a.version
                  ? '版本衝突 · 儲存前需重核|Conflict · review required'
                  : dirty
                    ? '草稿 · 未套用|Draft · not applied'
                    : editing
                      ? '編輯中|Editing'
                      : '檢視中|Read only',
              )}
            </span>
            <button
              className="action"
              disabled={busy}
              onClick={() => {
                close();
                edit(!editing);
              }}
            >
              {L(editing ? '暫停編輯|Pause' : '編輯|Edit')}
            </button>
            <button
              className="primary"
              disabled={!dirty || busy || !editing}
              onClick={review}
            >
              {L('儲存|Save')}
            </button>
          </div>,
          anchor,
        )}
      <fieldset disabled={!editing || busy} className="sheetFields">
        <div className="subject">
          <Select
            l="設定對象|Subject"
            opts={subjects}
            v={subject}
            on={choose}
          />
          <Toggle
            l="完整權限模式|Full permissions"
            v={full}
            on={mode}
            sub="切換顯示方式不會改變設定|Both views share this draft"
          />
        </div>
        <Row l="預設成員等級|Default member level" sub="0 – 100">
          <input
            aria-label="Level"
            type="number"
            min="0"
            max="100"
            value={store.level}
            style={{ width: 88 }}
            onChange={(e) => patch({ level: +e.target.value })}
          />
        </Row>
        {!group && full && (
          <Row l="發言門檻|Posting threshold" sub="0 – 100">
            <input
              aria-label="Posting threshold"
              type="number"
              min="0"
              max="100"
              value={store.postLevel ?? 0}
              style={{ width: 88 }}
              onChange={(e) => patch({ postLevel: +e.target.value })}
            />
          </Row>
        )}
        {persons[subject] && (
          <>
            <Row
              l="成員等級|Member level"
              sub={
                store['power:' + subject] == null
                  ? '使用預設|Default'
                  : '已指定|Override'
              }
            >
              <input
                aria-label="Member level"
                type="number"
                min="0"
                max="100"
                value={store['power:' + subject] ?? store.level}
                style={{ width: 88 }}
                onChange={(e) =>
                  patch({ ['power:' + subject]: +e.target.value })
                }
              />
            </Row>
            <Row
              l="重設個別權限|Clear individual overrides"
              on={() => {
                const next = { ...draft };
                for (const k of Object.keys(store))
                  if (
                    k.startsWith(subject + ':') ||
                    k === 'power:' + subject ||
                    k === 'until:' + subject
                  ) {
                    if (base.policy[k] != null) next[k] = null;
                    else delete next[k];
                  }
                change(next);
              }}
            />
          </>
        )}
        {persons[subject] && (
          <Select
            l="例外期限|Exception duration"
            opts={{
              0: '永久|Permanent',
              1: '1 小時|Hour',
              24: '1 天|Day',
              168: '7 天|Week',
            }}
            v={Math.max(
              0,
              Math.round(
                ((store['until:' + subject] || 0) - Date.now()) / 3600000,
              ),
            )}
            on={(v) =>
              patch({ ['until:' + subject]: +v ? Date.now() + 3600000 * v : 0 })
            }
          />
        )}
        {full && (
          <input
            style={{ width: '100%' }}
            placeholder={L('尋找權限|Find permission')}
            value={filter}
            onChange={(e) => query(e.target.value)}
          />
        )}
        <h4>
          {L(
            group
              ? '組織角色 · 不授予頻道存取權|Group only · no channel access'
              : '獨立授權 · 僅適用於此處|Independent grants for this resource',
          )}
        </h4>
        {full &&
          !topics.some((t) =>
            t.label.toLowerCase().includes(filter.toLowerCase()),
          ) && (
            <p role="status">{L('找不到相符的權限|No matching permission')}</p>
          )}
        {groups.map((cat) => {
          const risk = cat.startsWith('高風險');
          const warning = (
            <p className="riskNote">
              <I n="circle-alert" z={18} />
              {a.name} · {L(subjects[subject])} —{' '}
              {L(
                '允許管理角色可能讓成員更改他人權限。儲存前請核對授權對象。|Role management may let members change others’ permissions. Check the recipient before saving.',
              )}
            </p>
          );
          const items = topics.filter(
            (t) =>
              t.cat === cat &&
              (!full || t.label.toLowerCase().includes(filter.toLowerCase())),
          );
          if (!items.length) return null;
          const count = items.filter((t) => flag(t.key)).length,
            all = count === items.length;
          if (!full)
            return (
              <section key={cat} className="accessCategory">
                <Row
                  key={cat}
                  l={cat}
                  n={risk ? 'circle-alert' : undefined}
                  sub={items
                    .slice(0, 3)
                    .map((t) => L(t.label))
                    .join(' · ')}
                  expanded={expanded === cat}
                  on={() => setExpanded(expanded === cat ? '' : cat)}
                  end={
                    <span
                      className="verdict"
                      data-grant={all ? 'all' : count ? 'some' : 'none'}
                    >
                      <I
                        n={all ? 'check' : count ? 'circle-alert' : 'x'}
                        z={14}
                      />
                      {(all
                        ? L('允許|Allow')
                        : count
                          ? L('部分|Mixed')
                          : L('禁止|Deny')) +
                        ' ' +
                        count +
                        '/' +
                        items.length}
                    </span>
                  }
                />
                {expanded === cat && (
                  <div className="accessList">
                    {risk && warning}
                    {items.map((i) => (
                      <Toggle
                        key={i.key}
                        l={i.label}
                        sub={flag(i.key) ? '允許|Allowed' : '禁止|Denied'}
                        v={!!flag(i.key)}
                        on={(v) => patch({ [subject + ':' + i.key]: v })}
                      />
                    ))}
                    <div className="line">
                      <button
                        type="button"
                        className="action"
                        onClick={() => batch(true)}
                      >
                        {L('全部允許|Allow all')}
                      </button>
                      <button
                        type="button"
                        className="action"
                        onClick={() => batch(false)}
                      >
                        {L('全部禁止|Deny all')}
                      </button>
                    </div>
                  </div>
                )}
              </section>
            );
          function batch(v) {
            patch(
              Object.fromEntries(items.map((i) => [subject + ':' + i.key, v])),
            );
            close();
          }
          return (
            <section key={cat}>
              <h4>{L(cat)}</h4>
              {risk && warning}
              {items.map((i) => (
                <div
                  key={i.key}
                  className="accessRule"
                  data-explicit={store[subject + ':' + i.key] != null}
                >
                  <Toggle
                    l={i.label}
                    sub={
                      <>
                        <span className="ruleText" data-on={!!flag(i.key)}>
                          {L(flag(i.key) ? '允許|Allowed' : '禁止|Denied')}
                        </span>
                        {L(
                          i.key.startsWith('send_') &&
                            i.key !== 'send_messages' &&
                            !flag('send_messages')
                            ? '發送總權限已關閉|Sending is disabled'
                            : store[subject + ':' + i.key] == null
                              ? source(store, subject, i.key)
                                ? L('未指定 · |Unset · ') +
                                  source(store, subject, i.key).name
                                : '未指定 · 使用預設|Unset · Default rule'
                              : '已指定|Explicit rule',
                        )}
                      </>
                    }
                    v={flag(i.key)}
                    on={(v) => patch({ [subject + ':' + i.key]: v })}
                  />
                  <button
                    className="ruleDefault"
                    title={L(i.label) + ' · ' + L('取消指定|Clear override')}
                    aria-label={
                      L(i.label) + ' · ' + L('取消指定|Clear override')
                    }
                    disabled={store[subject + ':' + i.key] == null}
                    onClick={() => patch({ [subject + ':' + i.key]: null })}
                  >
                    <I n="rotate-ccw" z={16} />
                  </button>
                </div>
              ))}
            </section>
          );
        })}
      </fieldset>
      {dirty && editing && (
        <footer className="save">
          <button
            disabled={busy}
            onClick={() => {
              close();
              change({});
            }}
          >
            {L('還原|Revert')}
          </button>
          <button className="primary" disabled={busy} onClick={review}>
            {L('檢查變更|Review changes')} · {Object.keys(draft).length}
          </button>
        </footer>
      )}
    </>
  );
}
export function Governance({ a, k, nav, initial }) {
  const write = (type, data) => submit(type, data, a.id, a.version);
  const policy = async (diff) => {
    if (u.editor?.type === 'policy') stage(diff, a.policy);
    else return write('policy', { diff });
  };
  const draftRoles = u.editor?.diff?.roles || a.roles;
  const roles = async (roles, extra = {}) => {
      if (u.editor?.type === 'role') stage({ roles, ...extra }, a);
      else return write('role', { roles });
    },
    q =
      u.editor?.type === 'policy'
        ? { ...a.policy, ...u.editor.diff }
        : a.policy,
    links = q.links || [],
    members = a.members.filter((m) => m !== s.me);
  const [filter, F] = useState('');
  useEffect(() => F(''), [k]);
  const matches = (s) => s.toLowerCase().includes(filter.trim().toLowerCase());
  const logTitle = (v) => who(v.actor).name + ' · ' + L({
    policy:'權限與策略|Policies', member:'成員|Member', role:'角色|Role',
    rename:'資料|Profile', icon:'圖示|Icon', move:'移動引用|Move reference',
  }[v.type] || v.type);
  const filteredLog = k === 'audit' ? a.audit.filter(v =>
    matches([logTitle(v), stamp(v.time), ...v.changes.map(detailLine)].join(' '))) : [];
  const results = k === 'audit' ? filteredLog.length : k === 'roles'
    ? draftRoles.filter(r => matches(r.name)).length
    : a.members.filter(m => matches(memberName(m))).length;
  const filterLabel = L(({members:'篩選成員|Filter members',roles:'篩選角色|Filter roles',
    audit:'搜尋操作者或變更項目|Find an actor or change'})[k] || '篩選|Filter');
  const find = (
    <div className="settingsFilter">
    <input aria-label={filterLabel}
      style={{ width: '100%' }}
      placeholder={filterLabel}
      value={filter}
      onChange={(e) => F(e.target.value)}
      onKeyDown={e=>{ if(e.key==='Escape' && filter){ e.preventDefault();e.stopPropagation();F(''); } }}
    />
    <span role="status">{results ? results+' / '+(k==='audit'?a.audit.length:k==='roles'?draftRoles.length:a.members.length) : L(filter?'無符合結果|No matches':'尚無項目|No entries')}</span>
    </div>
  );
  function role(item, copy = false) {
    dialog(
      '角色設定|Role settings',
      <>
        {input('名稱|Name', 'name', item?.name || '')}
        <h4>{L('成員|Members')}</h4>
        {members.map((m) => (
          <label className="row" key={m}>
            <input
              type="checkbox"
              name="member"
              value={m}
              defaultChecked={!copy && item?.members.includes(m)}
            />
            {memberName(m)}
          </label>
        ))}
      </>,
      '儲存|Save',
      async (d, f) => {
        let r = {
          id: item && !copy ? item.id : id(),
          name: d.name,
          members: new FormData(f).getAll('member'),
        };
        await roles(
          item && !copy
            ? draftRoles.map((v) => (v === item ? r : v))
            : [...draftRoles, r],
          copy
            ? { copies: { ...u.editor?.diff?.copies, [r.id]: item.id } }
            : {},
        );
      },
    );
  }
  function manage(m) {
    const act = (action, l) =>
      ask(
        l,
        memberName(m) + ' · ' + a.name,
        () => write('member', { id: m, action }),
        l,
        true,
      );
    showInline(
      memberName(m),
      <>
        <Row
          n="user-round"
          l="個人資料|Profile"
          on={() => {
            close();
            set({ stage: 'home' });
            profile(m);
          }}
        />
        {a.admin && m !== s.me && (
          <>
            <Row
              n="sliders-horizontal"
              l="權限與例外|Permissions"
              on={() => {
                close();
                nav('rights',m);
              }}
            />
            {[
              [
                q['mute:' + m] > Date.now() ? 'unmute' : 'mute',
                q['mute:' + m] > Date.now()
                  ? '解除禁言|Unmute'
                  : '禁言一小時|Mute for 1h',
              ],
              ['kick', '移出|Remove'],
              ['ban', '封鎖加入|Ban'],
            ].map(([action, l]) => (
              <Row key={action} l={l} danger on={() => act(action, l)} />
            ))}
          </>
        )}
      </>,
    );
  }
  if (k === 'rights') return <Permissions a={a} initial={initial} />;
  if (k === 'roles')
    return (
      <>
        {find}
        <Row n="plus" l="新增角色|Create role" on={() => role()} />
        {draftRoles.map(
          (r, i) =>
            matches(r.name) && (
              <Row
                key={r.id}
                l={r.name}
                sub={
                  r.members.map(memberName).join('、') || '沒有成員|No members'
                }
              >
                {i > 0 && !filter && (
                  <B
                    n="arrow-up"
                    l="上移|Move up"
                    on={() => roles(up(draftRoles, i)).catch(error)}
                  />
                )}
                <B n="pencil" l="編輯|Edit" on={() => role(r)} />
                <B
                  n="ellipsis"
                  l="更多|More"
                  on={(e) =>
                    menu(e, [
                      ['copy', '複製|Copy', () => role(r, true)],
                      [
                        'trash-2',
                        '刪除|Delete',
                        () =>
                          ask(
                            '刪除角色|Delete role',
                            r.name +
                              ' · ' +
                              r.members.map(memberName).join(', '),
                            () => roles(draftRoles.filter((y) => y !== r)),
                            '刪除|Delete',
                            true,
                          ),
                        true,
                      ],
                    ])
                  }
                />
              </Row>
            ),
        )}
        <Row
          n="sliders-horizontal"
          l="編輯角色權限|Edit permissions"
          on={() => nav('rights')}
        />
      </>
    );
  if (k === 'members')
    return (
      <>
        {find}
        {a.members.map(
          (m) =>
            matches(memberName(m)) && (
              <button className="row" key={m} onClick={() => manage(m)}>
                <Avatar a={who(m)} size={38} />
                <span className="flex">
                  {memberName(m)}
                  <small>
                    {a.roles
                      .filter((r) => r.members.includes(m))
                      .map((r) => r.name)
                      .join(' · ')}
                  </small>
                </span>
                {q['mute:' + m] > Date.now() && L('禁言|Muted')}
                <I n="chevron-right" />
              </button>
            ),
        )}
        {Object.keys(q)
          .filter((k) => k.startsWith('ban:') && q[k])
          .map((k) => (
            <Row
              key={k}
              l={memberName(k.slice(4))}
              end="解除封鎖|Unban"
              on={() =>
                write('member', { id: k.slice(4), action: 'unban' }).catch(
                  error,
                )
              }
            />
          ))}
      </>
    );
  const inviteKey = sheetKey() + ':inviteInput';
  const fields =
    k === 'invite' && u.editor ? readSheet(inviteKey)?.diff || {} : {};
  if (k === 'invite')
    return (
      <>
        <Toggle
          l="暫停邀請|Pause invitations"
          v={q.pause}
          on={(pause) => policy({ pause }).catch(error)}
        />
        <h4>{L('建立邀請碼|New invite')}</h4>
        <form
          className="inviteFields"
          key={sheetKey() + String(!!u.editor)}
          onChange={(e) =>
            stash({
              key: inviteKey,
              diff: Object.fromEntries(new FormData(e.currentTarget)),
            })
          }
          onSubmit={(e) => {
            e.preventDefault();
            if (!u.editor || u.editor.busy || q.pause) return;
            const form = e.currentTarget;
            const d = Object.fromEntries(new FormData(form));
            if (!d.name?.trim()) return toast('請填寫名稱|Enter a name');
            policy({
              links: [
                ...links,
                {
                  name: d.name.trim(),
                  code: id().slice(0, 8),
                  expiry: Date.now() + Number(d.days) * 86400000,
                  limit: Number(d.count),
                  used: 0,
                  approval: !!d.approval,
                },
              ],
            })
              .then(() => {
                stash({ key: inviteKey, diff: {} });
                form.reset();
                for (const [key, val] of Object.entries({
                  name: '',
                  days: 7,
                  count: 10,
                }))
                  form.elements.namedItem(key).value = val;
                form.elements.namedItem('approval').checked = false;
              })
              .catch(error);
          }}
        >
          <fieldset disabled={!!q.pause}>
            {input('名稱|Name', 'name', fields.name || '')}
            {input('有效天數|Days', 'days', fields.days ?? 7, {
              type: 'number',
              min: 1,
              max: 365,
            })}
            {input('次數上限|Limit', 'count', fields.count ?? 10, {
              type: 'number',
              min: 1,
              max: 9999,
            })}
            <label className="line">
              <input
                name="approval"
                type="checkbox"
                defaultChecked={!!fields.approval}
              />
              {L('需要審核|Require approval')}
            </label>
            <button className="action" type="submit">
              {L('加入草稿|Add to draft')}
            </button>
          </fieldset>
        </form>
        <h4>
          {L('邀請碼|Invites')} · {links.length}
        </h4>
        {links.map((v) => (
          <Row
            key={v.code}
            l={v.name + ' · ' + v.code}
            sub={stamp(v.expiry) + ' · ' + v.used + '/' + v.limit + ' · ' + L(v.approval || q.approval ? '需審核|Approval required' : '可直接加入|Direct join')}
          >
            <B
              n="copy"
              l="複製|Copy"
              disabled={!a.policy.links?.some((link) => link.code === v.code)}
              on={() =>
                navigator.clipboard
                  .writeText(v.code)
                  .then(() => toast('已複製|Copied'))
                  .catch(error)
              }
            />
            <B
              n="trash-2"
              l="撤銷|Revoke"
              on={() =>
                ask('撤銷邀請|Revoke invite', v.name, () =>
                  policy({ links: links.filter((a) => a !== v) }),
                )
              }
            />
          </Row>
        ))}
        <h4>{L('加入申請|Join requests')}</h4>
        {!q.requests?.length && (
          <p>{L('沒有待審核的申請|No pending requests')}</p>
        )}
        {q.requests?.map((m) => (
          <Row l={memberName(m)} key={m}>
            {['approve', 'reject'].map((action, i) => (
              <button
                key={action}
                className="action"
                onClick={() => write('member', { action, id: m }).catch(error)}
              >
                {L(i ? '拒絕|Reject' : '批准|Approve')}
              </button>
            ))}
          </Row>
        ))}
      </>
    );
  if (k === 'audit')
    return (
      <>
        {find}
        <Row
          n="history"
          l="已記錄變更|Recorded changes"
          end={String(a.audit.length)}
        />
        {!a.audit.length && (
          <>
            <p>{L('暫無變更記錄|No changes recorded')}</p>
            <h4>{L('目前資料|Current state')}</h4>
            <Row
              n="info"
              l="資源版本|Resource version"
              end={String(a.version)}
            />
            <Row
              n="users-round"
              l="成員|Members"
              end={String(a.members.length)}
            />
            <Row
              n="contact-round"
              l="角色|Roles"
              end={String(a.roles.length)}
            />
            <Row
              n="link"
              l="邀請狀態|Invitations"
              end={a.policy.pause ? '已暫停|Paused' : '未暫停|Not paused'}
            />
          </>
        )}
        {filteredLog
          .map((v, i) => (
            <Row
              key={i}
              l={logTitle(v)}
              sub={stamp(v.time)}
              on={() =>
                dialog(
                  '變更內容|Changes',
                  v.changes.length
                    ? v.changes.map((c, j) => <p key={j}>{detailLine(c)}</p>)
                    : a.name,
                )
              }
            />
          ))}
      </>
    );
  if (k === 'spaces') {
    const list = s.list
      .filter((y) => y.group === a.id)
      .sort(
        (l, r) => (q.order || []).indexOf(l.id) - (q.order || []).indexOf(r.id),
      );
    return (
      <>
        <Row
          n="plus"
          l="新增頻道|New channel"
          on={() =>
            dialog(
              '新增頻道|New channel',
              <NewChannelFields />,
              '建立|Create',
              async (d) =>
                go(await submit('create', { ...d, kind: 'channel' }, a.id)),
            )
          }
        />
        {u.editor?.diff?.order && (
          <p className="sub" role="status">
            {L('待儲存的順序|Proposed order')} ·{' '}
            {list.map((ch) => ch.name).join(' → ')}
          </p>
        )}
        {list.map((y, i) => (
          <Row key={y.id} n="channel" l={y.name} sub={y.space}>
            {i > 0 && (
              <B
                n="arrow-up"
                l="上移|Move up"
                on={() =>
                  policy({
                    order: up(
                      list.map((v) => v.id),
                      i,
                    ),
                  }).catch(error)
                }
              />
            )}
            <B
              n="space"
              l="移動至其他空間|Move to space"
              on={() =>
                dialog(
                  '移動頻道引用|Move channel reference',
                  <>
                    {input('空間|Space', 'space', y.space)}
                    <p>
                      {L(
                        '僅變更排列，不調整成員與權限。|This changes organization only. Membership and permissions stay the same.',
                      )}
                    </p>
                  </>,
                  '移動|Move',
                  (d) =>
                    write('move', { channel: y.id, space: d.space.trim() }),
                )
              }
            />
            <B n="settings" l="設定|Settings" on={() => settings(y.id)} />
          </Row>
        ))}
      </>
    );
  }
  const toggle = (name, l) => (
    <Toggle l={l} v={q[name]} on={(v) => policy({ [name]: v }).catch(error)} />
  );
  if (k === 'apps')
    return (
      <>
        {toggle('commands', '成員可使用應用指令|Allow commands')}
        {toggle('bot', '只接收直接提及的指令|Only receive mentions')}
        {a.localHelp && <div className="policyNote">
          <I n="blocks" z={18}/>
          {L(!q.commands ? '成員無法執行本機指令。|Member commands disabled.' :
            q.bot ? '成員可在基本資料輸入 @Epo /help 查看可用設定。|Members can use @Epo /help in Overview.' :
            '成員可在基本資料輸入 /help 查看可用設定。|Members can use /help in Overview.')}
        </div>}
        <h4>{L('整合與角色限制|Integrations and role restrictions')}</h4>
        <Row
          n="link"
          l="Webhook"
          sub="僅設定目的地，不產生憑證|Destination only. No credentials issued"
          end={q.hook}
          on={() =>
            dialog(
              'Webhook',
              input('顯示名稱|Display name', 'name', q.hook),
              '儲存|Save',
              (d) => policy({ hook: d.name }),
            )
          }
        />
        <Row
          n="plus"
          l="新增指令規則|Add command rule"
          on={() =>
            dialog(
              '指令|Command',
              <>
                {input('指令|Command', 'cmd', '/poll')}
                <select name="role">
                  {a.roles.map((r) => (
                    <option key={r.id}>{r.name}</option>
                  ))}
                </select>
              </>,
              '儲存|Save',
              (d) => policy({ rules: [...(q.rules || []), d] }),
            )
          }
        />
        <h4>{L('指令規則|Command rules')} · {q.rules?.length || 0}</h4>
        {!q.rules?.length && <p className="policyNote">{L('尚未指定角色可用的指令。|No role-specific commands configured.')}</p>}
        {q.rules?.map((r, i) => (
          <Row
            key={i}
            l={r.cmd}
            end={r.role}
            on={() =>
              ask('移除規則|Remove rule', r.cmd, () =>
                policy({ rules: q.rules.filter((y) => y !== r) }),
              )
            }
          />
        ))}
      </>
    );
  return (
    <>
      {toggle('approval', '加入需審核|Approve new members')}
      {toggle('protect', '限制轉寄與複製|Restrict forwarding and copying')}
      <Select
        l="慢速模式|Slow mode"
        opts={{ 0: '關閉|Off', 10: '10 s', 60: '60 s', 300: '300 s' }}
        v={q.slow || 0}
        on={(slow) => policy({ slow: +slow }).catch(error)}
      />
      <h4>{L('自動審核|Auto moderation')}</h4>
      {toggle('filter', '攔截指定字詞|Block keywords')}
      <Row
        l="指定字詞|Keywords"
        end={q.words}
        on={() =>
          dialog(
            '攔截字詞|Blocked terms',
            input('以半形逗號分隔|Comma separated', 'words', q.words),
            '儲存|Save',
            policy,
          )
        }
      />
      <h4>{L('歷史與保密|History and privacy')}</h4>
      <Row n="history" l="歷史範圍|History" end="自加入起|Since joining" />
      <Row
        n="lock-keyhole"
        l="內容模式|Content"
        end={
          a.semi
            ? '伺服器可讀|Server readable'
            : a.kind === 'channel' && import.meta.env.MODE === 'isolated'
              ? '群組加密模式 · 模擬|Group E2EE mode · simulated'
              : '限成員|Members only'
        }
      />
      {a.kind === 'channel' &&
        a.admin &&
        import.meta.env.MODE === 'isolated' && (
          <Proposal a={a} stageChange={policy} />
        )}
    </>
  );
}

// Local review only. No confidentiality transition, epoch update or ACK.
function Proposal({ a, stageChange }) {
  const [reason, change] = useState('');
  const next = a.semi ? 'group-e2ee' : 'semi-public';
  const staged = u.editor?.diff?.privacyProposal,
    entry = staged || a.policy.privacyProposal;
  const valid =
    reason.trim() && !/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/u.test(reason);
  return (
    <section style={{ padding: '8px 12px' }}>
      <h4>{L('保密模式提案|Privacy proposal')}</h4>
      <b>
        {a.name} · {a.semi ? 'semi-public' : 'group-e2ee'} → {next}
      </b>
      <p>
        {a.semi
          ? L(
              '僅記錄提案。歷史內容不會因此加密。|A proposal will not encrypt existing history.',
            )
          : L(
              '半公開模式下伺服器可讀取內容。此提案不會切換模式或代替成員確認。|The server can read semi-public content. A proposal does not change the mode or acknowledge risk for members.',
            )}
      </p>
      {entry ? (
        <p role="status">
          {staged
            ? L('待儲存 · 本機提案|Pending local proposal')
            : L(
                '已記錄本機提案 · 模式未變更|Local proposal recorded · mode unchanged',
              )}{' '}
          · {entry.reason}
        </p>
      ) : (
        <>
          <label>
            {L('提案原因|Reason')}
            <input
              style={{ width: '100%', marginBlock: 8 }}
              name="proposalReason"
              maxLength={256}
              value={reason}
              onChange={(e) => change(e.target.value)}
            />
          </label>
          <button
            className="action"
            disabled={!valid}
            onClick={() =>
              stageChange({
                privacyProposal: {
                  kind: 'privacy-proposal',
                  target: next,
                  channelId: a.id,
                  reason: reason.trim(),
                },
              })
                .then(() => change(''))
                .catch(error)
            }
          >
            {L('加入草稿並審閱|Stage and review')}
          </button>
        </>
      )}
    </section>
  );
}
