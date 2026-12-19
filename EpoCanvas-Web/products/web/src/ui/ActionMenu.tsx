import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from './primitives';

export interface MenuAction { id: string; label: string; icon: string; action: () => void; disabled?: boolean; reason?: string; destructive?: boolean; }

/** An anchored, keyboard-operable command menu. It does not mutate authorization. */
export function ActionMenu({label, actions, icon='more'}:{label:string; actions:readonly MenuAction[]; icon?:string}) {
  const [open,setOpen]=useState(false);
  const root=useRef<HTMLDivElement>(null), trigger=useRef<HTMLButtonElement>(null), menu=useRef<HTMLDivElement>(null);
  const id=useId();
  const close=(restore=true)=>{setOpen(false);if(restore)trigger.current?.focus();};
  useEffect(()=>{
    if(!open)return;
    menu.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();
    const outside=(event:PointerEvent)=>{if(event.target instanceof Node&&!root.current?.contains(event.target))setOpen(false);};
    const key=(event:KeyboardEvent)=>{
      if(event.isComposing)return;
      if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close();}
      if(event.key==='Tab'){setOpen(false);return;}
      if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
      const items=Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')??[]);
      if(!items.length)return;
      event.preventDefault();
      const index=items.indexOf(document.activeElement as HTMLButtonElement);
      const next=event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length;
      items[next]?.focus();
    };
    document.addEventListener('pointerdown',outside);root.current?.addEventListener('keydown',key);
    const node=root.current;
    return()=>{document.removeEventListener('pointerdown',outside);node?.removeEventListener('keydown',key);};
  },[open]);
  return <div className="action-menu" ref={root}>
    <button ref={trigger} className="icon-button" type="button" aria-label={label} title={label} aria-haspopup="menu" aria-controls={id} aria-expanded={open} onClick={()=>setOpen(value=>!value)} onKeyDown={event=>{if(event.key==='ArrowDown'){event.preventDefault();setOpen(true);}}}><Icon name={icon}/></button>
    {open&&<div id={id} ref={menu} className="command-menu" role="menu" aria-label={label}>{actions.map(item=><button type="button" role="menuitem" key={item.id} disabled={item.disabled} title={item.reason} className={item.destructive?'destructive':''} onClick={()=>{close();item.action();}}><Icon name={item.icon} size={18}/><span>{item.label}</span></button>)}</div>}
  </div>;
}
