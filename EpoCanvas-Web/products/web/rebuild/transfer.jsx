import React, { useEffect, useState } from 'react';
import { client, L, Select, Row } from './ui';

const cases = {
  verified: '完整歷史|Declared history',
  partial: '部分歷史|Partial history',
  absent: '無來源|No source',
  revoked: '簽署者已撤銷|Revoked signer',
  mismatch: '內容衝突|Content mismatch',
};
const stages = {
  placeholder: '尚未下載|Not downloaded',
  downloading: '下載中|Downloading',
  paused: '已暫停|Paused',
  cancelled: '已取消|Cancelled',
  verifying: '核對中，尚不可預覽|Checking. Preview unavailable',
  ready: '可預覽|Ready',
  unsupported:
    '無法預覽 PDF，不會交給外部程式。|No PDF preview. No external viewer.',
};
const facts = {
  match: '相符|Match',
  mismatch: '不符|Mismatch',
  valid: '有效|Valid',
  accepted: '已接受|Accepted',
  revoked: '已撤銷|Revoked',
  complete_for_declared_refs: '已宣告的引用完整|Declared references complete',
  partial: '部分可用|Partial',
  not_checked: '未檢查|Unchecked',
  unknown: '未知|Unknown',
  not_declared: '未宣告|Not declared',
  candidate_found:
    '有候選，不能取代綁定|Candidate only. Binding still required.',
};
export function Transfer() {
  const owner = client.owner,
    { attachment: a, source, export: e, notice } = owner.getSnapshot();
  const run = (type, data = {}) => owner.dispatch({ type, ...data });
  const [open, show] = useState(false);
  const [bound, bind] = useState(null);
  const ready = a.stage === 'ready';
  const active = ['downloading', 'paused', 'verifying'].includes(a.stage);
  useEffect(
    () => () => {
      for (const type of ['attachment-close-preview', 'export-cancel'])
        void owner.dispatch({ type });
    },
    [owner],
  );
  const allowed = ready && bound === a.generation;
  const exporting =
    allowed && ['warning', 'identity-disclosure'].includes(e.stage);
  function begin(legacy) {
    bind(a.generation);
    run('export-begin', { legacy });
  }
  function download(sidecar) {
    const state = owner.getSnapshot();
    if (
      state.export.stage !== 'confirmed' ||
      state.attachment.generation !== bound ||
      !state.attachment.previewOpen ||
      !state.attachment.previewText ||
      state.session.status !== 'unlocked'
    )
      return;
    const link = document.createElement('a');
    link.download = sidecar ? 'source-receipt.json' : 'asset.bin';
    link.href = URL.createObjectURL(
      new Blob(
        [
          sidecar
            ? JSON.stringify({
                synthetic: true,
                signed: false,
                legacy: e.legacy,
                asset: 'asset.bin',
              })
            : state.attachment.previewText,
        ],
        { type: 'application/octet-stream' },
      ),
    );
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  }
  return (
    <section className="transfer">
      <h4>{L('隔離附件 · 合成資料|Isolated attachment · synthetic')}</h4>
      <Row
        n="file"
        l="DEMO.txt"
        sub={stages[a.stage]}
        end={active ? a.progress + '%' : ''}
      />
      {active && <progress max="100" value={a.progress} />}
      <div className="transferActions">
        {!active && !ready && (
          <button className="action" onClick={() => run('attachment-fetch')}>
            {L('下載範例|Fetch sample')}
          </button>
        )}
        {a.stage === 'paused' && (
          <button className="action" onClick={() => run('attachment-resume')}>
            {L('繼續下載|Resume')}
          </button>
        )}
        {a.stage === 'downloading' && (
          <button className="action" onClick={() => run('attachment-pause')}>
            {L('暫停下載|Pause')}
          </button>
        )}
        {active && (
          <button className="action" onClick={() => run('attachment-cancel')}>
            {L('取消下載|Cancel download')}
          </button>
        )}
        {!active && !ready && a.stage !== 'unsupported' && (
          <button
            className="action"
            onClick={() => run('attachment-unsupported')}
          >
            {L('檢查 PDF 預覽|Check PDF preview')}
          </button>
        )}
        {ready && (
          <button
            className="action"
            onClick={() => {
              if (a.previewOpen) {
                run('export-cancel');
                run('attachment-close-preview');
              } else run('attachment-preview');
            }}
          >
            {L(
              a.previewOpen
                ? '關閉預覽|Close preview'
                : '開啟預覽|Open preview',
            )}
          </button>
        )}
      </div>
      {ready && a.previewOpen && (
        <>
          <pre>{a.previewText ?? L('等待核准的文字|Awaiting text')}</pre>
          {a.previewText && !exporting && (
            <div className="transferActions">
              <button className="action" onClick={() => begin(false)}>
                {L('匯出明文|Export plaintext')}
              </button>
              <button className="action" onClick={() => begin(true)}>
                {L('匯出舊版範例|Export legacy sample')}
              </button>
            </div>
          )}
          {exporting && (
            <>
              <p className="danger" role="alert">
                {L(
                  e.stage === 'warning'
                    ? '明文檔案可能被其他應用程式或備份保留。僅匯出未簽署的合成範例。|Plaintext can persist in apps or backups. Unsigned fixture only.'
                    : 'PV-012 · 原始檔可能含有帳號與裝置識別碼，省略回執也無法保證匿名。|PV-012 · Embedded account and device IDs may remain without a receipt.',
                )}
              </p>
              <div className="transferActions">
                <button className="action" onClick={() => run('export-cancel')}>
                  {L('取消匯出|Cancel export')}
                </button>
                <button className="red" onClick={() => run('export-confirm')}>
                  {L(
                    e.stage === 'warning' && e.legacy
                      ? '繼續核對|Continue'
                      : '確認匯出|Confirm export',
                  )}
                </button>
              </div>
            </>
          )}
          {allowed && e.stage === 'confirmed' && e.output && (
            <div className="transferActions">
              <button className="action" onClick={() => download(false)}>
                asset.bin
              </button>
              <button className="action" onClick={() => download(true)}>
                source-receipt.json
              </button>
            </div>
          )}
        </>
      )}
      <Row n="info" l="來源詳情|Source details" on={() => show(!open)} />
      {open && (
        <>
          <Select
            l="合成來源|Synthetic case"
            opts={cases}
            v={source.variant}
            on={(variant) => run('source-variant', { variant })}
          />
          {Object.entries({
            binding: '內容綁定|Byte binding',
            signature: '簽章|Signature',
            signer: '簽署者|Signer',
            history: '宣告歷史|Declared history',
            auxiliary: '輔助關聯|Auxiliary link',
          }).map(([k, l]) => (
            <Row
              key={k}
              l={l}
              end={facts[source[k]]}
              danger={['revoked', 'mismatch'].includes(source[k])}
            />
          ))}
          <Row
            l="檢查來源生成資格|Check generation eligibility"
            on={() => run('unqualified-intent', { flow: 'dasw' })}
          />
          {notice?.includes('PV_GENERATION_UNQUALIFIED') && (
            <p className="danger" role="alert">
              {L(
                '無權建立新來源 · PV_GENERATION_UNQUALIFIED|Source generation unavailable · PV_GENERATION_UNQUALIFIED',
              )}
            </p>
          )}
        </>
      )}
    </section>
  );
}
