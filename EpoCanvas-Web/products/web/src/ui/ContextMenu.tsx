import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { MenuAction } from './ActionMenu';
import { Icon } from './primitives';

type Anchor = { x: number; y: number; align: 'start' | 'end'; first: 'first' | 'last' };

/** One command menu for a context target and its visible keyboard/touch fallback. */
export function ContextMenu({ label, actions, children, className = '' }: {
  label: string; actions: readonly MenuAction[]; children: ReactNode; className?: string;
}) {
  const id = useId();
  const region = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const [placement, setPlacement] = useState({ left: 8, top: 8 });
  const close = useCallback((restore = true) => {
    setAnchor(null);
    if (restore && returnFocus.current?.isConnected) returnFocus.current.focus({ preventScroll: true });
  }, []);
  const show = (next: Anchor, origin: HTMLElement) => {
    returnFocus.current = origin;
    setAnchor(next);
  };
  const showFromTrigger = (first: 'first' | 'last' = 'first') => {
    if (!trigger.current) return;
    const rect = trigger.current.getBoundingClientRect();
    show({ x: rect.right, y: rect.bottom + 6, align: 'end', first }, trigger.current);
  };
  useLayoutEffect(() => {
    if (!anchor || !menu.current) return;
    const rect = menu.current.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    setPlacement({
      left: Math.max(8, Math.min(anchor.align === 'end' ? anchor.x - rect.width : anchor.x, width - rect.width - 8)),
      top: Math.max(8, Math.min(anchor.y, height - rect.height - 8)),
    });
    const items = menu.current.querySelectorAll<HTMLButtonElement>('button:not(:disabled)');
    (items[anchor.first === 'last' ? items.length - 1 : 0] ?? menu.current).focus({ preventScroll: true });
  }, [anchor]);
  useEffect(() => {
    if (!anchor) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target) && !trigger.current?.contains(event.target)) close(false);
    };
    const focusOutside = (event: FocusEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target) && !region.current?.contains(event.target)) close(false);
    };
    const moved = (event: Event) => {
      if (event.target instanceof Node && menu.current?.contains(event.target)) return;
      close(false);
    };
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('focusin', focusOutside);
    document.addEventListener('scroll', moved, true);
    window.addEventListener('resize', moved);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('focusin', focusOutside);
      document.removeEventListener('scroll', moved, true);
      window.removeEventListener('resize', moved);
    };
  }, [anchor, close]);
  const menuKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); return; }
    if (event.key === 'Tab') { close(); return; }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault(); event.stopPropagation();
    const items = Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? []);
    if (!items.length) return;
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[next]?.focus();
  };
  return <div ref={region} className={`context-menu-region ${className}`} role="group" aria-label={label} tabIndex={0}
    onContextMenu={event => {
      event.preventDefault(); event.stopPropagation();
      if (!region.current) return;
      const active = document.activeElement;
      const origin = active instanceof HTMLElement && region.current.contains(active) ? active : region.current;
      const rect = region.current.getBoundingClientRect();
      show({ x: event.clientX || rect.left + 12, y: event.clientY || rect.bottom, align: 'start', first: 'first' }, origin);
    }}
    onKeyDown={event => {
      if (event.nativeEvent.isComposing || menu.current?.contains(event.target as Node)) return;
      if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return;
      event.preventDefault(); event.stopPropagation();
      const origin = event.target instanceof HTMLElement ? event.target : region.current;
      if (!origin) return;
      const rect = origin.getBoundingClientRect();
      show({ x: rect.left, y: rect.bottom, align: 'start', first: 'first' }, origin);
    }}>
    {children}
    <button ref={trigger} className="icon-button context-menu-trigger" type="button" aria-label={label} title={label} aria-haspopup="menu" aria-controls={anchor ? id : undefined} aria-expanded={Boolean(anchor)}
      onClick={() => anchor ? close() : showFromTrigger()}
      onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); event.stopPropagation(); showFromTrigger(event.key === 'ArrowUp' ? 'last' : 'first'); } }}><Icon name="more"/></button>
    {anchor && createPortal(<div ref={menu} id={id} className="command-menu context-command-menu" role="menu" tabIndex={-1} aria-label={label}
      style={{ position: 'fixed', left: placement.left, top: placement.top, right: 'auto', bottom: 'auto', zIndex: 95, minWidth: 'min(232px, calc(100vw - 16px))', maxWidth: 'min(20rem, calc(100vw - 16px))', maxHeight: 'calc(100vh - 16px)', overflowY: 'auto', transformOrigin: 'top left' }}
      onKeyDown={menuKey} onContextMenu={event => { event.preventDefault(); event.stopPropagation(); }}>
      {actions.map(item => <button type="button" role="menuitem" key={item.id} disabled={item.disabled} title={item.reason} className={item.destructive ? 'destructive' : ''} onClick={() => { close(); item.action(); }}><Icon name={item.icon} size={18}/><span>{item.label}</span></button>)}
    </div>, document.body)}
  </div>;
}
