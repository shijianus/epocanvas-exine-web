import React from 'react';
import {L} from './ui';

// Parse a small, non-executable Markdown subset. Never load linked resources.
function spans(line) {
  return line.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`|~~[^~\n]+~~|\*[^*\n]+\*|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\))/g)
    .map((v,i)=>{
      if(!(i%2)) return v;
      if(v.startsWith('**'))return <strong key={i}>{v.slice(2,-2)}</strong>;
      if(v.startsWith('~~'))return <del key={i}>{v.slice(2,-2)}</del>;
      if(v.startsWith('*'))return <em key={i}>{v.slice(1,-1)}</em>;
      if(v.startsWith('['))return <span key={i} className="accent" title={v.slice(v.indexOf('](')+2,-1)}>{v.slice(1,v.indexOf(']('))}</span>;
      return <code key={i}>{v.slice(1,-1)}</code>;
    });
}
export function Reading({text=''}) {
  let fenced=false;
  return <aside className="reading" aria-label={L('預覽|Preview')}>
    {String(text).split('\n').map((line,i)=>{
      if(/^```/.test(line)){fenced=!fenced;return null;}
      if(fenced)return <code key={i} className="codeLine">{line||'\u00a0'}</code>;
      const m=line.match(/^(#{1,4}|>|[-+*])\s+(.+)/);
      if(!m)return <div key={i}>{spans(line||'\u00a0')}</div>;
      const Block=m[1][0]==='#'?'h'+(m[1].length+1):m[1]==='>'?'blockquote':'div';
      return <Block key={i}>{Block==='div'?'•  ':null}{spans(m[2])}</Block>;
    })}
  </aside>;
}
