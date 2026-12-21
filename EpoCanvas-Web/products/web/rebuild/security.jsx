import { lab } from './lab';
import React, { useState, useEffect } from 'react';
import { client, L, Row, I, Toggle, ask, toast, close, me, Avatar } from './ui';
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
  const [expanded, expand] = useState({});
  const o = client.owner,
    s = o.getSnapshot(),
    b = s.backup,
    g = s.migration,
    m = s.mnemonic,
    z = s.pairing;
  function act(type, data = {}) {
    return o.dispatch({ type, ...data });
  }
  const source = s.devices.find((d) => d.id === 'demo-android-02');
  const verified =
    s.faults.uv &&
    (pairing || s.devices.some((d) => d.current && d.status === 'mature'));
  const maturity = (d) =>
    d.status === 'retired'
      ? '已撤銷|Retired'
      : d.status === 'mature'
        ? '已成熟|Mature'
        : '觀察期還有 ' +
          d.daysRemaining +
          ' 天|Observation · ' +
          d.daysRemaining +
          ' days left';
  const dev = s.devices.find((d) => d.id === page);
  useEffect(() => {
    const clear = () => o.dispatch({ type: 'mnemonic-close' });
    const onHide = () => {
      if (document.hidden) clear();
    };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', clear);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', clear);
      clear();
    };
  }, [o]);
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
      {!verified && (
        <p className="danger" role="alert">
          {L(
            !s.faults.uv
              ? '無法獨立驗證使用者，敏感操作已鎖定。|User verification unavailable. Sensitive actions locked.'
              : '目前裝置尚在觀察期，無法撤銷裝置、還原、檢視密鑰或切換遷移。|During observation, revoke, restore, key review and cutover are locked.',
          )}
        </p>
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
            <div key={n} className="trustDetail">
              <button
                type="button"
                className="row"
                aria-expanded={!!expanded[n]}
                aria-controls={'trust-' + n}
                onClick={() => expand((v) => ({ ...v, [n]: !v[n] }))}
              >
                <I n={n} />
                <span className="flex">
                  {L(l)}
                  <small>
                    {L(
                      n === 'link-2' && lab.actor
                        ? '隔離測試僅使用本機 HTTP，沒有 TLS。|Loopback HTTP only. No TLS.'
                        : sub,
                    )}
                  </small>
                </span>
                <I n="chevron-down" z={16} />
              </button>
              <p id={'trust-' + n} hidden={!expanded[n]}>
                {L(d)}
              </p>
            </div>
          ))}
          <h4>{L('裝置|Devices')}</h4>
          {s.devices.map((d) => (
            <Row
              key={d.id}
              n={d.current ? 'monitor' : 'smartphone'}
              l={d.name}
              sub={d.current ? '此裝置|Current device' : ''}
              end={maturity(d)}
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
          <Row l="裝置狀態|Status" end={maturity(dev)} />
          {dev.wipe !== 'none' && (
            <p className="danger" role="status">
              {L(
                {
                  wipe_requested:
                    '已要求清除，等待送達。|Wipe requested. Awaiting delivery.',
                  wipe_command_delivered:
                    '清除指令已送達，尚未證實清除。|Command delivered. Erasure not verified.',
                  wipe_outcome_unknown:
                    '清除結果未知，請勿假設資料已刪除。|Wipe outcome unknown. Data may remain.',
                }[dev.wipe],
              )}
            </p>
          )}
          {!dev.current &&
            verified &&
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
          {z.stage === 'expired' && (
            <p role="alert" className="danger">
              {L(
                '比對碼已過期，請重新配對。|Comparison expired. Start a new pairing.',
              )}
            </p>
          )}
          {z.stage === 'result-lost' ? (
            <Row
              l="查詢原配對結果|Retrieve original result"
              sub={z.ceremony + ' · ' + z.remaining + ' s'}
              on={() => act('pair-reconcile')}
            />
          ) : z.stage === 'active' ? (
            <p>{L('本機配對流程已完成|Local pairing complete')}</p>
          ) : z.stage === 'import' ? (
            verified && (
              <Row
                l="匯入合成裝置資料|Import synthetic device"
                on={() => act('pair-import')}
              />
            )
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
          {b.stage === 'restore-confirm' && verified && (
            <Row
              danger
              l="還原並鎖定|Restore and lock"
              on={() =>
                ask(
                  '還原|Restore',
                  '目前工作階段將鎖定。|This session will lock.',
                  () => act('backup-confirm-restore'),
                  '還原並鎖定|Restore and lock',
                  true,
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
          {!verified ? null : m.stage === 'reading' ? (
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
          {g.step > 0 &&
            (g.outbox === 'reconciled' ? (
              <p role="status">
                {L(
                  '來源已接納 1 筆，2 筆結果未知。未重新傳送。|One admitted at source. Two unresolved. Nothing resent.',
                )}
              </p>
            ) : (
              <Row
                l="核對原寄件匣|Reconcile original outbox"
                sub="3 筆結果未知，不會重送。|3 unresolved. No resend."
                on={() => act('migration-reconcile')}
              />
            ))}
          {g.step === 3 ? (
            <p role="status">
              {L('已切換 · 匯入歷史記錄|Switched · Importing history')}{' '}
              {g.importProgress}%
            </p>
          ) : (
            <>
              {g.step === 2 && source && source.status !== 'retired' && (
                <Toggle
                  l="取代原裝置|Replace device"
                  v={g.choice === 'replace'}
                  on={(v) =>
                    act('migration-choice', { choice: v ? 'replace' : 'add' })
                  }
                />
              )}
              {(g.step !== 2 || verified) && (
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
                          g.choice === 'replace'
                            ? source.name +
                                L(
                                  ' 將被撤銷。切換後將在背景匯入歷史記錄。| will be retired. History will import in the background.',
                                )
                            : L(
                                '保留原裝置，切換後將在背景匯入歷史記錄。|Keep the source device and import history in the background.',
                              ),
                          () => act('migration-cutover'),
                          '確認切換|Confirm cutover',
                          g.choice === 'replace',
                        )
                      : act(
                          g.step ? 'migration-new-device' : 'migration-inspect',
                        )
                  }
                />
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
