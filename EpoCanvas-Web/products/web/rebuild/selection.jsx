import { channelKind } from './channel-model';
import React, { useState, useEffect } from 'react';
import {
  s,
  p,
  u,
  x,
  get,
  set,
  L,
  B,
  I,
  submit,
  stamp,
  who,
  dialog,
  ask,
  error,
  toast,
  Row,
  close,
} from './ui';
import { canSee } from './port';
export function toggleMessage(id) {
  const ids = new Set(u.selected);
  if (ids.has(id)) ids.delete(id);
  else ids.add(id);
  set({ selected: ids.size ? [...ids] : null, menu: null });
}
export function Selection({ send, loaded }) {
  const r = x.id,
    list = x.messages.filter(
      (m) => u.selected.includes(m.id) && canSee(m, s.me),
    );
  const allowed = () =>
    get(r)?.messages.filter(
      (m) => list.some((i) => i.id === m.id) && canSee(m, s.me),
    ) || [];
  const cancel = () => set({ selected: null });
  const eligible = loaded.filter(m => canSee(m, s.me)).map(m => m.id);
  const complete = eligible.length > 0 && eligible.every(id => u.selected.includes(id));
  const selectLoaded = () => set({ selected: eligible.length ? eligible : null });
  useEffect(() => {
    const shortcut = e => {
      if (e.defaultPrevented || e.isComposing || u.modal || u.menu || u.composerExpanded ||
          !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.key.toLowerCase() !== 'a' ||
          e.target.closest?.('textarea,input,select,[contenteditable=true]')) return;
      e.preventDefault();
      selectLoaded();
    };
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  });
  function review() {
    dialog(
      '檢視選取項目|Review selection',
      allowed().map((m) => (
        <div key={m.id} className="audit">
          <small>
            {who(m.sender).name} · {stamp(m.time)}
          </small>
          {m.text}
          {m.caption && <p>{m.caption}</p>}
        </div>
      )),
    );
  }
  function forward() {
    dialog(
      '轉寄到|Forward to',
      s.list
        .filter(
          (a) => a.canWrite && (a.kind !== 'channel' || channelKind(a) === 'text') && !a.semi && a.kind !== 'group' && a.id !== r,
        )
        .map((a) => (
          <Row
            key={a.id}
            l={a.name}
            on={() => {
              if (
                !get(r) ||
                get(r).policy.protect ||
                !get(a.id)?.canWrite ||
                get(a.id).semi ||
                allowed().length !== list.length
              )
                return close();
              for (const { id,text, type, url, bytes, caption } of allowed())
                send({ text, type, url, bytes, caption, ...(s.coverEditing && {forwardFrom:{resource:r,id}}) }, a.id);
              close();
              cancel();
            }}
          />
        )),
    );
  }
  async function remove() {
    const failed = [];
    for (const m of allowed()) {
      if (!get(r)) break;
      try {
        await submit('delete', { id: m.id, notify: false }, r);
      } catch {
        failed.push(m.id);
      }
    }
    if (x?.id === r) set({ selected: failed.length ? failed : null });
    if (failed.length)
      toast('部分未刪除，已保留選取|Failed items remain selected');
  }
  return (
    <div className="bar selectbar">
      <B n="x" l="取消選取|Cancel selection" on={cancel} />
      <b className="flex" aria-live="polite">
        {L('已選取|Selected')} {list.length}
      </b>
      <B n="check-square" l="全選已載入的訊息|Select all loaded messages"
        on={selectLoaded} disabled={complete || !eligible.length} aria-keyshortcuts="Control+A Meta+A" />
      <B
        n="eye"
        l="檢視選取項目|Review selection"
        disabled={!list.length}
        on={review}
      />
      {!x.policy.protect && list.length > 0 && (
        <>
          <B
            n="copy"
            l="複製選取項目|Copy selection"
            on={() =>
              navigator.clipboard
                .writeText(
                  allowed()
                    .map((m) => m.text)
                    .join('\n'),
                )
                .then(() => toast('已複製|Copied'))
                .catch(error)
            }
          />
          {!list.some((m) => m.votes) &&
            s.list.some(
              (a) => a.id !== r && !a.semi && a.kind !== 'group' && a.canWrite,
            ) && (
              <B n="forward" l="轉寄選取項目|Forward selection" on={forward} />
            )}
        </>
      )}
      <B
        n="trash-2"
        c="danger"
        l="刪除選取項目|Delete selection"
        disabled={!list.length}
        on={() =>
          ask(
            '刪除選取項目|Delete selection',
            L(
              '只刪除此裝置的副本，不會撤回。|Only removes your local copies.',
            ) +
              ' × ' +
              list.length,
            remove,
            '刪除|Delete',
            true,
          )
        }
      />
    </div>
  );
}
function Preview({ file }) {
  const [broken, failed] = useState(false);
  const [url, show] = useState(''),
    [content, read] = useState(null);
  useEffect(() => {
    const v = URL.createObjectURL(file);
    show(v);
    if (/^text\//.test(file.type) || /\.(txt|md|csv|json)$/i.test(file.name))
      file.slice(0, 16384).text().then(read);
    return () => URL.revokeObjectURL(v);
  }, [file]);
  return (
    <div className="filePreview">
      {/^image\/(jpeg|png|webp|gif)$/.test(file.type) ? (
        broken ? (
          <p>{L('無法解碼這張圖片|Image cannot be decoded')}</p>
        ) : (
          url && <img src={url} onError={() => failed(true)} />
        )
      ) : file.type.startsWith('video/') ? (
        <video controls src={url} />
      ) : file.type.startsWith('audio/') ? (
        <audio controls src={url} />
      ) : content != null ? (
        <pre>{content}</pre>
      ) : (
        <I n="file" z={44} />
      )}
      <p>{file.name}</p>
      <small>
        {file.type || L('二進位檔案|Binary')} · {file.size.toLocaleString()} B
      </small>
    </div>
  );
}
function Thumb({ file }) {
  const [url, show] = useState(null);
  useEffect(() => {
    if (
      !/^image\/(png|jpeg|gif|webp)$/.test(file.type) ||
      file.size > 1500000
    ) {
      show(null);
      return;
    }
    const src = URL.createObjectURL(file);
    show(src);
    return () => URL.revokeObjectURL(src);
  }, [file]);
  return url ? (
    <img width="48" height="40" alt="" onError={() => show(null)} src={url} />
  ) : (
    <I n="file" />
  );
}
export function PendingFiles() {
  return (
    <div className="fileTray scroll">
      <div className="line">
        <b className="cut">
          {L('待傳送|Attachments')} · {u.drop.files.length}
        </b>
        <B n="x" l="取消全部|Remove all" on={() => set({ drop: null })} />
      </div>
      {u.drop.files.map((f, i) => (
        <div className="line" key={i}>
          <button
            className="line flex"
            type="button"
            onClick={() => dialog('檔案預覽|Preview', <Preview file={f} />)}
          >
            <Thumb file={f} key={f.name + f.lastModified} />
            <span className="cut">{f.name}</span>
            <small>{Math.ceil(f.size / 1024)} KB</small>
          </button>
          <B
            n="x"
            l="移除|Remove"
            on={() => {
              const files = u.drop.files.filter((_, j) => j !== i);
              set({ drop: files.length ? { ...u.drop, files } : null });
            }}
          />
        </div>
      ))}
    </div>
  );
}
