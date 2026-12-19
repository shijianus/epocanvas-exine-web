import { createRoot } from 'react-dom/client';
import {Genesis} from './features/flows/Genesis';
import App from './app/App';
import './styles.css';
import { bootstrapWeb } from '../runtime/bootstrap';
const root=createRoot(document.getElementById('root')!);
root.render(<main className="startup-message"><h1>EpoCanvas Web</h1><p>僅供演示／測試 · TEST ONLY · Connecting to an isolated session with synthetic data…</p></main>);
void bootstrapWeb().then(services=>{
  const q=new URLSearchParams(location.search);
  const practice=q.get('entry')==='create'&&q.get('fixture')==='empty'&&services.owner.kind==='synthetic-owner'&&(!q.has('backend')||q.get('backend')==='local');
  root.render(practice?<Genesis owner={services.owner} locale={q.get('lang')==='zh-Hant'?'zh-Hant':'en'}/>:<App services={services}/>);
  window.addEventListener('pagehide',()=>services.dispose(),{once:true});
}).catch(error=>root.render(<main className="startup-message"><strong>僅供演示／測試 · TEST ONLY</strong><h1>Connection unavailable</h1><p>Synthetic data only. Never enter credentials or private files.</p><p role="alert">{error instanceof Error?error.message:String(error)}</p><a className="button" href="./">Start an isolated local test</a><button className="button" onClick={()=>location.reload()}>Retry connection</button></main>));
