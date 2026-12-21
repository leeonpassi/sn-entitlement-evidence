import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {evaluate,policy} from './policy.js';
import sample from './sample.json';

const title='Entitlement Evidence';
const guide='Compare CRM and billing observations. Try C1 for agreement, C2 for a dispute, C3 for stale evidence or C4 for missing data.';
const format=value=>JSON.stringify(value,null,2);
const initial=format(sample);
function ServerPanel({text}){
 const [message,show]=useState('');
 const [id,setId]=useState('');
 const [busy,setBusy]=useState(false);
 async function invoke(action,verdict){
   setBusy(true);
   try{
     const body=action==='submit'?{action,key:crypto.randomUUID(),input:JSON.parse(text),source:'simulation'}:{action,id,verdict};
     const res=await fetch('/api/x_snc_lp_entitle/decisions/run',{method:'POST',
       headers:{'Content-Type':'application/json','X-UserToken':window.g_ck},body:JSON.stringify(body)});
     const data=await res.json();
     if(!res.ok)throw Error(data.result?.error||data.error?.message||'Request denied');
     const run=data.result||data;
     setId(run.id);
     show(format(run));
   }catch(e){show(e.message);}
   finally{setBusy(false);}
 }
 return <article><h2>Instance evidence</h2>
  <p>Save a synthetic run with your ServiceNow identity. Simulations cannot be approved.</p>
  <button disabled={busy} onClick={()=>invoke('submit')}>Save simulation</button>
  <input aria-label="Run ID" value={id} onChange={e=>setId(e.target.value)} placeholder="Run ID" style={{width:'32ch',padding:10}}/>
  <button disabled={busy||!id} onClick={()=>invoke('read')}>Retrieve</button>
  <button disabled={busy||!id} onClick={()=>invoke('review','reject')}>Reject as reviewer</button>
  {message&&<pre aria-live="polite">{message}</pre>}
 </article>
}

function App(){
 const [text,setText]=useState(initial);
 const [history,setHistory]=useState([]);
 const [error,setError]=useState('');
 function run(raw){
   try{
     const result=evaluate(JSON.parse(raw),Date.now());
     setHistory(old=>[{raw,...result},...old].slice(0,10));
     setError('');
   }catch{setError('Invalid fixture. Restore the sample or check the input fields.');}
 }
 const latest=history[0];
 return <main>
  <style>{`
   *{box-sizing:border-box}body{margin:0;background:#f1f5f7;color:#102d3a;font:16px/1.55 system-ui}
   main{max-width:1220px;margin:auto;padding:5vw 4vw}h1{font-size:clamp(30px,5vw,56px);letter-spacing:-.04em;margin:10px 0}
   small{letter-spacing:.12em;font-weight:bold;color:#096959}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,365px),1fr));gap:20px}
   article{padding:24px;border-radius:16px;background:white;border:1px solid #d8e1e5;min-width:0}
   textarea,pre{font:14px/1.55 monospace;white-space:pre-wrap;overflow-wrap:anywhere;width:100%;background:#f4f8fa;border:0;border-radius:8px;padding:15px;max-height:440px;overflow:auto}
   textarea{height:340px}button,a{display:inline-block;background:#075e57;color:white;padding:11px 17px;border:none;border-radius:9px;margin:6px 8px 6px 0;cursor:pointer;text-decoration:none;font:inherit}
   button+button{color:#123746;background:#dfebef}h2{margin-top:0}p{max-width:780px}
  `}</style>
  <small>DECISION LAB / {policy.toUpperCase()}</small><h1>{title}</h1>
  <p>{guide}</p>
  <section><article><h2>Scenario</h2><textarea aria-label="Scenario JSON" value={text} onChange={e=>setText(e.target.value)}/>
  <button onClick={()=>run(text)}>Evaluate</button><button onClick={()=>{setText(initial);run(initial)}}>Restore sample</button>
  {error&&<p role="alert">{error}</p>}</article>
  <article aria-live="polite"><h2>{latest?latest.decision:'Decision evidence'}</h2>
  {latest?<><small>{latest.eligible?'ELIGIBLE FOR REVIEW':'REQUIRES INVESTIGATION'}</small>
  {latest.raw!==text&&<p>Input changed. Evaluate again to refresh.</p>}<pre>{format(latest.evidence)}</pre></>:<p>Evaluate the sample, change a fact and compare the decision.</p>}</article></section>
  <ServerPanel text={text}/><h3>Session history</h3>{history.map((r,i)=><button key={i} onClick={()=>{setText(r.raw);run(r.raw)}}>Replay {history.length-i} · {r.decision}</button>)}
  <p>Synthetic preview runs in this browser. For an audited submission, copy the JSON into a new request. The outbound connector starts disabled.</p>
  <a href="/x_snc_lp_entitle_request.do?sys_id=-1">New request ↗</a>
 </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
