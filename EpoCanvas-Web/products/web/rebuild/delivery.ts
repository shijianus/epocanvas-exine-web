import { canSee, type Resource, type Item, type Snapshot } from './port';

export function delivery(p: Snapshot['prefs'], me:string, a:Pick<Resource,'id' | 'group'>, now=Date.now()) {
  const mode=(id:string)=>p.muted?.includes(id) || Number(p['muteUntil:'+id] || 0)>now ? 'none' : p['notice:'+id];
  return {
    mode: mode(a.id) ?? (a.group && mode(a.group)) ?? mode(me) ?? 'all',
    hidden: p['hide:'+a.id] ?? (a.group && p['hide:'+a.group]) ?? p['hide:'+me] ?? false,
  };
}

export function notice(view:Snapshot,a:Resource,m:Item) {
  if(!m.unreadHere || !canSee(m,view.me) || m.sender===view.me ||
    view.prefs['block:'+m.sender]) return;
  const {mode,hidden}=delivery(view.prefs,view.me,a);
  const names=[view.me,view.prefs.profile?.name].filter(Boolean);
  const body=[m.text,m.caption].filter(Boolean).join(' ');
  if(mode==='none' || (mode==='mentions' && !names.some(n=>body.toLowerCase()
    .split(/(?:^|[\s，。])@/u).slice(1).some(part=>part.startsWith(n.toLowerCase()) &&
    !/^[\p{L}\p{N}_]/u.test(part.slice(n.length)))))) return;
  return {name:a.name,body:hidden || a.semi || a.policy.protect ? '' : body.slice(0,96)};
}
