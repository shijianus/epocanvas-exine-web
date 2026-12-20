()=>{let nodes=[],svg={},assets={},styles=Array.from(document.querySelectorAll('*')).find(e=>e.style.getPropertyValue('--paper'))||document.body
function c(col){if(col.includes('color(')){let v=col.slice(col.indexOf(' ')+1,-1).split(' ').slice(0,3);return v.map(c=>Math.round(Number(c)*255).toString(16).padStart(2,'0')).join('')}let m=col.match(/[\d.]+/g);return m&&m.length>=3&&m[3]!=='0'?m.slice(0,3).map(q=>Number(q).toString(16).padStart(2,'0')).join('')+(m.length>3?Math.round(+m[3]*255).toString(16).padStart(2,'0'):''):''}
function r(b){return [b.x,b.y,b.width,b.height].map(n=>Math.round(n*10)/10)}
function walk(el,clip=[0,0,innerWidth,innerHeight],area='Body'){
 let st=getComputedStyle(el),b=el.getBoundingClientRect(),[x,y,w,h]=r(b),tag=el.tagName.toLowerCase(),cl=el.getAttribute('class')||'',fg=c(st.color),bg=c(st.backgroundColor),rd=st.borderTopLeftRadius.endsWith('%')?Math.min(w,h)/2:parseFloat(st.borderTopLeftRadius)||0;
 if(el.classList?.contains("nativeLabel"))return
 if(st.display==='none'||+st.opacity===0||st.visibility==='hidden')return
 if(tag==='aside'||tag==='main'||tag==='header'||tag==='footer'||tag==='dialog'||el.matches('.side,.dock,.flow,.composer,.settings,.rail,.results,.stage'))area=(cl||tag).slice(0,34)
 let inside=(b)=>b.right>clip[0]&&b.bottom>clip[1]&&b.left<clip[2]&&b.top<clip[3]&&b.width&&b.height
 function rec(kind,...data){nodes.push([area,kind,...data])}
 if(inside(b)){
 if(tag==='canvas'||(tag==='img'&&el.closest('.folioPrint')&&el.src.startsWith('data:'))){rec('p',...r(b),rd,'custom');return}
 if(tag==='select'){rec('t',x+5,y+h/2,parseFloat(st.fontSize),400,fg,el.selectedOptions[0]?.textContent||'',w);return}
 if(tag==='svg'){let name=el.parentElement.getAttribute('title')||el.querySelector('title')?.textContent?.slice(0,25)||'';let s=el.outerHTML.replace(/<title[^>]*>.*?<\/title>/gi,'').replaceAll('currentColor','#'+fg);let id=0;for(let a of s)id=(id*31+a.charCodeAt(0))|0;svg[id]=[name,s];rec('i',...r(b),id);return}
 let border=parseFloat(st.borderTopWidth)||0
 let pic=tag==='img'?el.currentSrc:st.backgroundImage.startsWith('url(')?st.backgroundImage.slice(5,-2):''
 if(pic&&!pic.startsWith('data:')){let pos=st.backgroundPosition.split(' ').map(v=>parseFloat(v)||0);let key=pic.split('/').pop().split('-')[0];if(key==='people')key+=pos[0]/50+3*pos[1]/50;rec('p',...r(b),rd,key)}
 else if(bg||border)rec('b',...r(b),rd,bg,border,c(st.borderTopColor),el.title||cl.slice(0,30))
 if((tag==='input'||tag==='textarea')&&!['checkbox','range','radio','file'].includes(el.type)&&(el.value||el.placeholder))rec('t',x+2,y+h/2,parseFloat(st.fontSize),+st.fontWeight,el.value?fg:'677889',el.value||el.placeholder,w)
 if(tag==='input'&&['checkbox','radio'].includes(el.type))rec('b',...r(b),rd||4,el.checked?'155b7e':'ffffff',1,'788a9a','Toggle')
 }
 if(st.overflowY!=='visible'||st.overflowX!=='visible')clip=[Math.max(clip[0],b.left),Math.max(clip[1],b.top),Math.min(clip[2],b.right),Math.min(clip[3],b.bottom)]
 for(let child of el.childNodes)if(child.nodeType===1)walk(child,clip,area);else if(child.nodeType===3&&child.textContent.trim()&&tag!=='style'&&tag!=='script'){
 let ra=document.createRange();ra.selectNodeContents(child);let boxes=Array.from(ra.getClientRects());if(!boxes.some(inside))continue
 let t=child.textContent.trim(),a=boxes[0],k=Math.min(a.width,clip[2]-a.left)
 if(k>0)rec('t',+a.left.toFixed(1),+(a.top+a.height/2).toFixed(1),parseFloat(st.fontSize),+st.fontWeight,fg,t,Math.round(k),boxes.length,parseFloat(st.lineHeight)||0)
 }
}
walk(document.body)
return {size:[innerWidth,innerHeight],nodes,svg}}
