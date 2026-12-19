import React, { useState, useEffect } from 'react';
import {
  client,
  L,
  Row,
  I,
  Toggle,
  ask,
  dialog,
  toast,
  close,
  me,
  Avatar,
} from './ui';
const axes = [
  [
    'badge-check',
    '客戶端發行|Client release',
    '此網頁沒有正式發行資格。|No production Web qualification.',
    '如需進行正式操作，請改用已驗證的用戶端。|Use a verified client for production.',
  ],
  [
    'link-2',
    '傳輸連線 · TLS|Transport · TLS',
    '沒有遠端服務連線。|No remote connection.',
    '瀏覽器與網頁之間的連線不能證明訊息來源。|Browser transport does not prove message origin.',
  ],
  [
    'layer0',
    '裝置基礎信任 · Layer-0|Platform · Layer-0',
    '無法從瀏覽器驗證執行環境。|Environment not attested.',
    '請從受信任的裝置檢查平台完整性。|Check integrity on a trusted device.',
  ],
  [
    'ec-device',
    '裝置與回滾保護|Device & rollback',
    '未取得可核驗的回滾證據。|No verifiable rollback evidence.',
    '不要將本機紀錄視為最新裝置清單。|Recheck device state before making changes.',
  ],
];
export function Security({ pairing = false }) {
  const [page, to] = useState(pairing ? 'pair' : '');
  const o = client.owner,
    s = o.getSnapshot(),
    b = s.backup,
    g = s.migration,
    m = s.mnemonic,
    z = s.pairing;
  function act(type, data = {}) {
    return o.dispatch({ type, ...data });
  }
  const dev = s.devices.find((d) => d.id === page);
  useEffect(
    () => () => {
      o.dispatch({ type: 'mnemonic-close' });
    },
    [],
  );
  function home() {
    act('mnemonic-close');
    to('');
  }
  return (
    <>
      {pairing && (
        <button className="action" onClick={() => location.reload()}>
          {L('離開本機配對|Exit local pairing')}
        </button>
      )}
      {page && !pairing && (
        <button className="action" onClick={home}>
          <I n="arrow-left" /> {L('安全總覽|Overview')}
        </button>
      )}
      {!page ? (
        <>
          <div className="identity">
            <Avatar a={me} />
            <div className="flex">
              {me.name}
              <small>{L('目前工作階段 · Web|Current session · Web')}</small>
            </div>
            <button className="action" onClick={() => act('session-lock')}>
              <I n="lock-keyhole" />
              {L('鎖定|Lock')}
            </button>
          </div>
          <h4>{L('可以核實的資訊|Verification')}</h4>
          {axes.map(([n, l, sub, d]) => (
            <Row
              key={n}
              {...{ n, l, sub }}
              on={() => dialog(l, <p>{L(d)}</p>)}
            />
          ))}
          <h4>{L('裝置|Devices')}</h4>
          {s.devices.map((d) => (
            <Row
              key={d.id}
              n={d.current ? 'monitor' : 'smartphone'}
              l={d.name}
              end={
                d.status === 'retired'
                  ? '已撤銷|Revoked'
                  : d.current
                    ? '此裝置|Current'
                    : '觀察中|In observation'
              }
              on={() => to(d.id)}
            />
          ))}
          {Object.entries({
            pair: ['plus', '配對裝置|Pair device'],
            backup: ['ec-backup', '備份與還原|Backup and restore'],
            key: ['ec-key', '復原密鑰|Recovery key'],
            recover: ['mihr', '託管復原|Managed recovery'],
            move: ['arrow-right', '從舊版遷移|Migration'],
          }).map(([k, [n, l]]) => (
            <Row key={k} n={n} l={l} on={() => to(k)} />
          ))}
        </>
      ) : dev ? (
        <>
          <h3>{dev.name}</h3>
          <Row
            l="裝置狀態|Status"
            end={
              dev.status === 'retired'
                ? '已撤銷|Retired'
                : dev.current
                  ? '此工作階段|This session'
                  : dev.daysRemaining + ' d'
            }
          />
          {dev.wipe !== 'none' && (
            <p>
              {L(
                '已要求清除，無法保證實體抹除。|Wipe requested. Physical erasure cannot be guaranteed.',
              )}
            </p>
          )}
          {!dev.current &&
            dev.status !== 'retired' &&
            [
              ['device-revoke', '撤銷裝置|Revoke'],
              ['device-wipe', '撤銷並要求清除|Revoke and request wipe'],
            ].map(([type, l]) => (
              <Row
                danger
                key={type}
                l={l}
                on={() =>
                  ask(
                    l,
                    dev.name +
                      L(
                        ' 將失去存取權。無法保證清除已下載內容。| will lose access. Downloads may remain.',
                      ),
                    () => act(type, { id: dev.id }),
                    l,
                    true,
                  )
                }
              />
            ))}
        </>
      ) : page === 'pair' ? (
        <>
          <h3>{L('配對裝置|Pair device')}</h3>
          <p>
            {L(
              '僅使用隔離比對碼，不要輸入金鑰。|Use the isolated comparison code only.',
            )}
          </p>
          {z.stage === 'active' ? (
            <p>{L('本機配對流程已完成|Local pairing complete')}</p>
          ) : z.stage === 'import' ? (
            <Row
              l="匯入合成裝置資料|Import synthetic device"
              on={() => act('pair-import')}
            />
          ) : z.stage === 'ready' ? (
            <Row l="確認配對|Confirm pairing" on={() => act('pair-finish')} />
          ) : z.stage === 'provision' ? (
            <Row
              l="核對並繼續|Compare and continue"
              sub={z.ceremony + ' · ' + z.remaining + ' s'}
              on={() => act('pair-compare')}
            />
          ) : (
            <Row l="開始配對|Begin pairing" on={() => act('pair-begin')} />
          )}
        </>
      ) : page === 'backup' ? (
        <>
          <h3>{L('備份與還原|Backup and restore')}</h3>
          <Row
            l="檢查隔離備份|Inspect local backup"
            end={b.stage === 'verified' ? L('可還原|Ready') : b.progress + '%'}
            on={() => act('backup-verify')}
          />
          {b.stage === 'verified' && (
            <Row
              l="準備還原|Prepare restore"
              on={() => act('backup-restore')}
            />
          )}
          {b.stage === 'restore-confirm' && (
            <Row
              danger
              l="還原並鎖定|Restore and lock"
              on={() =>
                ask(
                  '還原|Restore',
                  '目前工作階段將鎖定。|This session will lock.',
                  () => act('backup-confirm-restore'),
                )
              }
            />
          )}
          <Row
            l="檢查備份資格 · SHBF|Backup eligibility · SHBF"
            end={
              b.shbf === 'eligible'
                ? '符合本機條件|Eligible locally'
                : b.shbf === 'blocked'
                  ? '不符合|Blocked'
                  : ''
            }
            on={() => act('shbf-check')}
          />
        </>
      ) : page === 'key' ? (
        <>
          <h3>{L('復原密鑰|Recovery key')}</h3>
          <p>
            {L(
              '僅練習復原順序。不可輸入或匯出真實密鑰。|Practice only. Real keys cannot be entered or exported.',
            )}
          </p>
          {m.stage === 'reading' ? (
            <>
              <h2>✳　◆　◉　▲　▣</h2>
              <Row
                l="開始核對|Check order"
                end={m.secondsRemaining + ' s'}
                on={() => act('mnemonic-quiz')}
              />
            </>
          ) : m.stage === 'quiz' ? (
            <>
              <p>{m.question + 1} / 5</p>
              {['◉', '▣', '✳', '▲', '◆'].map((v) => (
                <button
                  className="action"
                  key={v}
                  onClick={() =>
                    act('mnemonic-answer', {
                      correct: v === '✳◆◉▲▣'[m.question],
                    })
                  }
                >
                  {v}
                </button>
              ))}
            </>
          ) : (
            <Row
              l={
                m.stage === 'passed'
                  ? '順序正確|Matched'
                  : m.stage === 'failed'
                    ? '順序有誤，重試|Mismatch. Retry'
                    : '檢視復原練習|Review practice'
              }
              on={() => act('mnemonic-begin', { mode: 'review' })}
            />
          )}
        </>
      ) : page === 'recover' ? (
        <>
          <h3>{L('託管身分復原 · MIHR|Managed recovery · MIHR')}</h3>
          <Row
            l="檢查帳號資格|Check eligibility"
            on={() => act('mihr-request')}
          />
          {b.mihr === 'unavailable' && (
            <p>
              {L(
                '此帳號未啟用託管復原，請使用原有受信任裝置。|Unavailable. Use your trusted device.',
              )}
            </p>
          )}
        </>
      ) : (
        <>
          <h3>{L('遷移|Migration')}</h3>
          <p>
            {L(
              '不會連接或更改舊版裝置。|No legacy device is contacted or changed.',
            )}
          </p>
          {g.step === 3 ? (
            <p>{g.importProgress}%</p>
          ) : (
            <>
              {g.step === 2 && (
                <Toggle
                  l="取代原裝置|Replace device"
                  v={g.choice === 'replace'}
                  on={(v) =>
                    act('migration-choice', { choice: v ? 'replace' : 'add' })
                  }
                />
              )}
              <Row
                l={
                  [
                    '檢查來源|Inspect source',
                    '準備新裝置|Prepare device',
                    '確認切換|Confirm cutover',
                  ][g.step]
                }
                on={() =>
                  g.step === 2
                    ? ask(
                        '遷移|Migrate',
                        '這會更改本次工作階段。|This changes this session.',
                        () => act('migration-cutover'),
                      )
                    : act(g.step ? 'migration-new-device' : 'migration-inspect')
                }
              />
            </>
          )}
        </>
      )}
    </>
  );
}
