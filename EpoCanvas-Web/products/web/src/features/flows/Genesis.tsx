import {useEffect,useSyncExternalStore} from 'react';
import type {UiOwnerPort,Locale} from '../../../../../shared/core-ports/ui-owner';
import {translate as t} from '../../ui/catalog';
import {FlowPanel} from './FlowPanel';

/** Mounted only in a fresh, empty Web practice session. No prior account port is reused. */
export function Genesis({owner,locale}:{owner:UiOwnerPort;locale:Locale}){
 const snapshot=useSyncExternalStore(owner.subscribe,owner.getSnapshot);
 useEffect(()=>{
   document.documentElement.lang=locale;
   const timer=setInterval(()=>owner.tick(),250);
   const clear=()=>{if(document.hidden)void owner.dispatch({type:'mnemonic-close'});};
   document.addEventListener('visibilitychange',clear);
   return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',clear);};
 },[owner,locale]);
 const done=snapshot.mnemonic.stage==='passed';
 return <div className="experience-app product-ui account-entry">
   <div className="demo-boundary" role="note"><strong>僅供演示／測試 · TEST ONLY</strong><span>{t(locale,'Synthetic data only. Never enter a real recovery phrase.','僅限合成資料。請勿輸入真實復原詞。')}</span></div>
   <main className="genesis-page">
    <FlowPanel embedded route="account/create" owner={owner} snapshot={snapshot} locale={locale}/>
    {done&&<p role="status">{t(locale,'Practice complete. No identity or key was created.','已完成練習，未建立身分或金鑰。')}</p>}
    <a className="button" href="./">{t(locale,done?'Start a new isolated session':'End practice and start a new isolated session',done?'開始新的隔離工作階段':'結束練習並開始新的隔離工作階段')}</a>
   </main>
 </div>;
}
