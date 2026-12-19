import { cloneElement, useId, useState, type ButtonHTMLAttributes, type ReactElement, type ReactNode, type SelectHTMLAttributes } from 'react';
import { Icon } from './primitives';

/** Presentation controls only. Authorization and operation results remain with their Owner. */
export function Button({variant='secondary',loading=false,icon,children,className='',disabled,...props}:ButtonHTMLAttributes<HTMLButtonElement>&{variant?:'primary'|'secondary'|'quiet'|'danger';loading?:boolean;icon?:string}) {
  return <button {...props} type={props.type??'button'} disabled={disabled||loading} aria-busy={loading||undefined} className={`button ec-button ${variant==='secondary'?'':variant} ${className}`}>
    {loading?<span className="ec-spinner" aria-hidden="true"/>:icon?<Icon name={icon} size={20}/>:null}{children}
  </button>;
}

export function Switch({checked,onChange,label,description,disabled=false}:{checked:boolean;onChange:(value:boolean)=>void;label:string;description?:string;disabled?:boolean}) {
  const id=useId();
  return <span className="ec-switch-wrap"><button type="button" role="switch" aria-checked={checked} aria-label={label} aria-describedby={description?id:undefined} disabled={disabled} className="ec-switch" onClick={()=>onChange(!checked)}><span className="ec-switch-track" aria-hidden="true"><span className="ec-switch-thumb">{checked&&<Icon name="check" size={12}/>}</span></span></button>{description&&<span className="sr-only" id={id}>{description}</span>}</span>;
}

export function Checkbox({checked,onChange,label,description,disabled=false}:{checked:boolean;onChange:(checked:boolean)=>void;label:ReactNode;description?:string;disabled?:boolean}) {
  const id=useId();
  return <label className={`ec-checkbox-label ${disabled?'is-disabled':''}`}><input type="checkbox" checked={checked} disabled={disabled} onChange={event=>onChange(event.target.checked)} aria-describedby={description?id:undefined}/><span className="ec-checkmark" aria-hidden="true">{checked&&<Icon name="check" size={14}/>}</span><span className="ec-choice-copy"><span>{label}</span>{description&&<span id={id}>{description}</span>}</span></label>;
}

export interface Choice<T extends string=string> {value:T;label:string;description?:string;disabled?:boolean;icon?:string}
export function RadioGroup<T extends string>({label,value,onChange,options,disabled=false,className=''}:{label:string;value:T;onChange:(value:T)=>void;options:readonly Choice<T>[];disabled?:boolean;className?:string}) {
  const name=useId();
  return <fieldset className={`ec-radio-group ${className}`} disabled={disabled}><legend className="sr-only">{label}</legend>{options.map(option=><label className={`ec-radio-row ${option.value===value?'selected':''}`} key={option.value}><input type="radio" name={name} value={option.value} checked={value===option.value} disabled={option.disabled} onChange={()=>onChange(option.value)}/><span className="ec-radio-mark" aria-hidden="true"/>{option.icon&&<Icon name={option.icon}/>}<span className="ec-choice-copy"><strong>{option.label}</strong>{option.description&&<span>{option.description}</span>}</span></label>)}</fieldset>;
}

export function SegmentedControl<T extends string>({label,value,onChange,options,disabled=false}:{label:string;value:T;onChange:(value:T)=>void;options:readonly Choice<T>[];disabled?:boolean}) {
  const name=useId();
  return <fieldset className="ec-segmented" disabled={disabled}><legend className="sr-only">{label}</legend>{options.map(option=><label key={option.value} className={value===option.value?'selected':''}><input type="radio" name={name} value={option.value} checked={value===option.value} disabled={option.disabled} onChange={()=>onChange(option.value)}/>{option.icon&&<Icon name={option.icon} size={18}/>}<span>{option.label}</span>{value===option.value&&<Icon name="check" size={16}/>}</label>)}</fieldset>;
}

export function SettingsGroup({title,description,children,className=''}:{title:string;description?:string;children:ReactNode;className?:string}) {
  const id=useId();
  return <section className={`ec-settings-group ${className}`} aria-labelledby={id}><header><h2 id={id}>{title}</h2>{description&&<p>{description}</p>}</header><div className="ec-settings-group-body">{children}</div></section>;
}

export function SettingsRow({icon,label,description,value,onClick,children,danger=false,className=''}:{icon?:string;label:string;description?:ReactNode;value?:ReactNode;onClick?:()=>void;children?:ReactNode;danger?:boolean;className?:string}) {
  const content=<>{icon&&<span className="ec-row-icon"><Icon name={icon} size={24}/></span>}<span className="ec-row-copy"><strong>{label}</strong>{description&&<span>{description}</span>}</span>{(value!==undefined||children)&&<span className="ec-row-trailing">{value!==undefined&&<span className="ec-row-value">{value}</span>}{children}</span>}{onClick&&<Icon name="chevron-right" size={20}/>}</>;
  return onClick?<button type="button" className={`ec-settings-row actionable ${danger?'destructive':''} ${className}`} onClick={onClick}>{content}</button>:<div className={`ec-settings-row ${danger?'destructive':''} ${className}`}>{content}</div>;
}

export function Select({label,children,className='',...props}:Omit<SelectHTMLAttributes<HTMLSelectElement>,'aria-label'>&{label:string}) {
  return <span className={`ec-select ${className}`}><select {...props} aria-label={label}>{children}</select><Icon name="chevron-down" size={16}/></span>;
}

export function Slider({label,value,onChange,values,disabled=false,valueText=(value:number)=>`${value}%`}:{label:string;value:number;onChange:(value:number)=>void;values:readonly number[];disabled?:boolean;valueText?:(value:number)=>string}) {
  const id=useId(),index=Math.max(0,values.indexOf(value));
  return <div className="ec-slider"><div className="ec-slider-value"><label htmlFor={id}>{label}</label><output htmlFor={id}>{valueText(value)}</output></div><input id={id} type="range" min={0} max={values.length-1} step={1} value={index} aria-valuetext={valueText(value)} disabled={disabled} onChange={event=>onChange(values[Number(event.target.value)]!)} style={{'--range-progress':`${index/Math.max(1,values.length-1)*100}%`} as React.CSSProperties}/><div className="ec-slider-endpoints" aria-hidden="true"><span>{valueText(values[0]!)}</span><span>{valueText(values[values.length-1]!)}</span></div></div>;
}

export function StatusNotice({tone='neutral',title,children,className=''}:{tone?:'neutral'|'warning'|'danger'|'success';title:string;children?:ReactNode;className?:string}) {
  return <div className={`ec-status-notice tone-${tone} ${className}`} role={tone==='danger'?'alert':'status'}><Icon name={tone==='danger'||tone==='warning'?'alert':tone==='success'?'check':'info'} size={24}/><div><strong>{title}</strong>{children&&<div>{children}</div>}</div></div>;
}

export function Tooltip({label,children}:{label:string;children:ReactElement<{'aria-describedby'?:string}>}) {
  const [dismissed,setDismissed]=useState(false),id=useId();
  const target=cloneElement(children,{'aria-describedby':[children.props['aria-describedby'],id].filter(Boolean).join(' ')});
  return <span className={`ec-tooltip-anchor ${dismissed?'dismissed':''}`} onPointerEnter={()=>setDismissed(false)} onFocus={()=>setDismissed(false)} onKeyDown={event=>{if(event.key==='Escape')setDismissed(true);}}>{target}<span className="ec-tooltip" id={id} role="tooltip">{label}</span></span>;
}
