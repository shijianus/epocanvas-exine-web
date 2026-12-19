import { useEffect, useRef, type ReactNode } from 'react';
import { stateById, translate, type Locale } from './catalog';
const original = new Set(['conversation','hierarchy','person','device','key','identity-change','content-private','server-readable','network','settings','attachment','source','download','pause','retry','sending','sent','partial','send','backup','recovery','alert','offline','more']);
const folio=new Set('hide-scope open-scope build-sheet transport-link device-history private-pair write access-scope scope-channel reference pin silent session typing appearance personal security-center read-scale no-results harbor weekend cedar fieldnotes drawer send-record archive-tray save-draft group-members'.split(' '));
const embedded = typeof document!=='undefined' && document.getElementById('ec-artwork')!==null;
const reserved = new Set(['layer0-reference-shield','shbf-account-temporary','shbf-eligibility-badge-blocked','shbf-eligibility-badge-enabled','shbf-eligibility-badge-default','mihr-recovery-status-v1','logo-mark','logo-wordmark','favicon']);
export function Icon({name,size=20,className=''}:{name:string;size?:number;className?:string}) {
  if (reserved.has(name)) return <img src={`/assets/original/brand/${name}.svg`} width={size} height={size} className={`icon reserved-icon ${className}`} alt="" aria-hidden="true"/>;
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={`icon ${className}`}><use href={embedded?`#ec-icon-${name}`:folio.has(name)?`/assets/folio/${name}.svg#icon`:original.has(name)?`/assets/original/icons.svg#ec-icon-${name}`:`/assets/extensions/${name}.svg#icon`}/></svg>;
}
export function StateBadge({id,locale='en',detail=false}:{id:string;locale?:Locale;detail?:boolean}) {
  const s=stateById(id);
  return <span className={`state-badge semantic-${s.semantic}`} data-state={id} title={translate(locale,s.detail_en,s.detail_zh_hant)}><Icon name={s.icon} size={16}/><span>{translate(locale,s.copy_en,s.copy_zh_hant)}{detail&&<small>{translate(locale,s.detail_en,s.detail_zh_hant)}</small>}</span></span>;
}
export function IconButton({icon,label,onClick,active,disabled=false}:{icon:string;label:string;onClick:()=>void;active?:boolean;disabled?:boolean}) {
  return <button className={`icon-button ${active?'active':''}`} type="button" title={label} aria-label={label} aria-pressed={active} onClick={onClick} disabled={disabled}><Icon name={icon}/></button>;
}

type ModalEntry = { dialog: HTMLDivElement; backdrop: HTMLDivElement };
type IsolationEntry = { restore: () => void };
const modalStack: ModalEntry[] = [];
const isolatedBackground = new Map<HTMLElement, IsolationEntry>();
let modalTreeObserver: MutationObserver | undefined;

// A dialog owns temporary interaction isolation, never the owner's vault lock.
// Preserve inert changes made by another owner while the dialog is open.
function isolate(element: HTMLElement): IsolationEntry {
  let outsideValue = element.getAttribute('inert');
  const observer = new MutationObserver(records => {
    if (!records.length) return;
    outsideValue = element.getAttribute('inert');
    enforce();
  });
  const enforce = () => {
    if (!element.hasAttribute('inert')) element.setAttribute('inert', '');
    observer.takeRecords(); // Discard only this helper's enforcement mutation.
  };
  observer.observe(element, { attributes: true, attributeFilter: ['inert'] });
  enforce();
  return {
    restore() {
      // Cleanup can precede MutationObserver delivery in the same task.
      if (observer.takeRecords().length) outsideValue = element.getAttribute('inert');
      observer.disconnect();
      if (outsideValue === null) element.removeAttribute('inert');
      else element.setAttribute('inert', outsideValue);
    },
  };
}

function syncModalIsolation() {
  const required = new Set<HTMLElement>();
  const active = modalStack.at(-1);
  if (active) {
    let branch: HTMLElement = active.backdrop;
    while (branch.parentElement) {
      for (const sibling of branch.parentElement.children) {
        if (sibling !== branch && sibling instanceof HTMLElement) required.add(sibling);
      }
      if (branch.parentElement === document.body) break;
      branch = branch.parentElement;
    }
  }
  for (const [element, isolation] of isolatedBackground) {
    if (!required.has(element)) {
      isolation.restore();
      isolatedBackground.delete(element);
    }
  }
  for (const element of required) {
    if (!isolatedBackground.has(element)) isolatedBackground.set(element, isolate(element));
  }
}

function availableForFocus(element: HTMLElement) {
  return element.isConnected && !element.closest('[inert], [hidden]') &&
    !element.matches(':disabled') && element.getClientRects().length > 0 &&
    getComputedStyle(element).visibility !== 'hidden';
}

function tabStops(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(
    'button, a[href], input, select, textarea, [contenteditable="true"], [tabindex]',
  )).filter(element => element.tabIndex >= 0 && availableForFocus(element))
    .sort((a, b) => (a.tabIndex || Number.MAX_SAFE_INTEGER) - (b.tabIndex || Number.MAX_SAFE_INTEGER));
}

export function Modal({title,children,onClose,wide=false,closeLabel='Close',feedback,variant='dialog'}:{title:string;children:ReactNode;onClose:()=>void;wide?:boolean;closeLabel?:string;feedback?:string;variant?:'dialog'|'drawer'}) {
  const ref=useRef<HTMLDivElement>(null);
  const backdropRef=useRef<HTMLDivElement>(null);
  const closeRef=useRef(onClose);
  closeRef.current=onClose;
  useEffect(()=>{
    const dialog=ref.current, backdrop=backdropRef.current;
    if(!dialog || !backdrop)return;
    const prev=document.activeElement instanceof HTMLElement?document.activeElement:null;
    const entry={dialog,backdrop};
    modalStack.push(entry);
    syncModalIsolation();
    if(!modalTreeObserver){
      modalTreeObserver=new MutationObserver(syncModalIsolation);
      modalTreeObserver.observe(document.body,{childList:true,subtree:true});
    }
    dialog.focus({preventScroll:true});
    const key=(event:KeyboardEvent)=>{
      if(modalStack.at(-1)!==entry)return;
      if(event.key==='Escape'&&!event.isComposing){
        event.preventDefault();event.stopPropagation();closeRef.current();return;
      }
      if(event.key!=='Tab')return;
      const nodes=tabStops(dialog), first=nodes[0], last=nodes.at(-1);
      if(!first||!last){event.preventDefault();dialog.focus({preventScroll:true});return;}
      const active=document.activeElement;
      if(!active||!dialog.contains(active)||active===dialog){
        event.preventDefault();(event.shiftKey?last:first).focus();
      }else if(event.shiftKey&&active===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&active===last){event.preventDefault();first.focus();}
    };
    const containFocus=(event:FocusEvent)=>{
      if(modalStack.at(-1)===entry&&event.target instanceof Node&&!dialog.contains(event.target)){
        (tabStops(dialog)[0]??dialog).focus({preventScroll:true});
      }
    };
    document.addEventListener('keydown',key,true);
    document.addEventListener('focusin',containFocus,true);
    return()=>{
      document.removeEventListener('keydown',key,true);
      document.removeEventListener('focusin',containFocus,true);
      const wasActive=modalStack.at(-1)===entry;
      const index=modalStack.indexOf(entry);
      if(index!==-1)modalStack.splice(index,1);
      syncModalIsolation();
      if(!modalStack.length){modalTreeObserver?.disconnect();modalTreeObserver=undefined;}
      if(!wasActive)return;
      const activeDialog=modalStack.at(-1)?.dialog;
      if(prev&&availableForFocus(prev)&&(!activeDialog||activeDialog.contains(prev)))prev.focus({preventScroll:true});
      else if(activeDialog)activeDialog.focus({preventScroll:true});
      else{
        const fallback=document.querySelector<HTMLElement>('[data-modal-focus-fallback]');
        if(fallback&&availableForFocus(fallback))fallback.focus({preventScroll:true});
        else tabStops(document.body)[0]?.focus({preventScroll:true});
      }
    };
  },[]);
  return <div className={`modal-backdrop ${variant==='drawer'?'drawer-backdrop':''}`} ref={backdropRef} onMouseDown={e=>{if(e.target===e.currentTarget)closeRef.current();}}><div className={`modal ${wide?'wide':''}`} role="dialog" aria-modal="true" aria-label={title} ref={ref} tabIndex={-1}><div className="modal-environment" role="note">僅供演示／測試 · TEST ONLY<span>合成資料 · Synthetic data</span></div><div className="modal-heading"><h2>{title}</h2><IconButton icon="close" label={closeLabel} onClick={()=>closeRef.current()}/></div>{feedback&&<div className="modal-feedback notice" role="status" aria-live="polite" aria-atomic="true">{feedback}</div>}<div className="modal-body">{children}</div></div></div>;
}
export function EmptyState({icon='conversation',title,body}:{icon?:string;title:string;body:string}) {return <div className="empty-state"><span className="empty-icon"><Icon name={icon} size={32}/></span><h2>{title}</h2><p>{body}</p></div>;}
export function SectionTitle({eyebrow,title,description,children}:{eyebrow:string;title:string;description:string;children?:ReactNode}) {return <header className="section-title"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{children}</header>;}
