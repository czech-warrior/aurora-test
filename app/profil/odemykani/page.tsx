'use client';
import { useState } from 'react';
export default function Unlock(){
  const [code,setCode]=useState(''); const [msg,setMsg]=useState('');
  async function unlock(){const r=await fetch('/api/groups/unlock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code})});const d=await r.json();setMsg(d.error||`Skupina „${d.group}“ byla odemčena.`)}
  return <div style={{maxWidth:720,margin:'80px auto',padding:24}}><a href="/profil">← Profil</a><h1>Odemknout skupinu</h1><p>Objevený kód spojí tvůj Discord účet se skrytou skupinou.</p><div className="panel"><div className="field"><label>Objevený kód</label><input value={code} onChange={e=>setCode(e.target.value)} /></div><button className="btn" onClick={unlock}>Odemknout</button>{msg&&<p>{msg}</p>}</div></div>
}
