'use client';
import { useState } from 'react';

type Group={id:number;name:string;description:string};
type Article={id:number;title:string;slug:string;visibility:string;category:string};

export default function AdminPanel({initialGroups, initialArticles}:{initialGroups:Group[];initialArticles:Article[]}){
  const [groups,setGroups]=useState(initialGroups); const [articles,setArticles]=useState(initialArticles);
  const [msg,setMsg]=useState(''); const [busy,setBusy]=useState(false);
  const [group,setGroup]=useState({name:'',description:'',code:''});
  const [article,setArticle]=useState({title:'',content:'',category:'SVĚT A LORE',parent:'',visibility:'public',groupIds:[] as number[]});
  async function createGroup(){ setBusy(true); setMsg(''); const r=await fetch('/api/admin/groups',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(group)}); const d=await r.json(); setMsg(d.error||'Skupina vytvořena.'); if(r.ok){ setGroup({name:'',description:'',code:''}); window.location.reload(); } setBusy(false); }
  async function saveArticle(){ setBusy(true); setMsg(''); const r=await fetch('/api/admin/articles',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(article)}); const d=await r.json(); setMsg(d.error||'Článek uložen.'); if(r.ok){ setArticle({title:'',content:'',category:'SVĚT A LORE',parent:'',visibility:'public',groupIds:[]}); window.location.reload(); } setBusy(false); }
  function toggleGroup(id:number){setArticle(a=>({...a,groupIds:a.groupIds.includes(id)?a.groupIds.filter(x=>x!==id):[...a.groupIds,id]}))}
  return <div className="admin panel-stack">
    <div className="panel"><div className="eyebrow">CONTROL CENTER</div><h1>Admin</h1><p>Správa skupin, odemykání a tajného obsahu Aurory.</p>{msg&&<div className="tag">{msg}</div>}</div>
    <div className="panel"><h2>Nová skupina</h2><div className="form-row"><div className="field"><label>Název</label><input value={group.name} onChange={e=>setGroup({...group,name:e.target.value})}/></div><div className="field"><label>Objevitelský kód</label><input value={group.code} onChange={e=>setGroup({...group,code:e.target.value})}/></div></div><div className="field"><label>Popis</label><textarea value={group.description} onChange={e=>setGroup({...group,description:e.target.value})}/></div><button className="btn" disabled={busy} onClick={createGroup}>Vytvořit skupinu</button></div>
    <div className="panel"><h2>Nový / upravitelný článek</h2><div className="form-row"><div className="field"><label>Název</label><input value={article.title} onChange={e=>setArticle({...article,title:e.target.value})}/></div><div className="field"><label>Viditelnost</label><select value={article.visibility} onChange={e=>setArticle({...article,visibility:e.target.value})}><option value="public">Veřejné</option><option value="group">Skupina</option><option value="dm">DM ONLY</option></select></div></div><div className="form-row"><div className="field"><label>Kategorie</label><input value={article.category} onChange={e=>setArticle({...article,category:e.target.value})}/></div><div className="field"><label>Nadřazená stránka</label><input value={article.parent} onChange={e=>setArticle({...article,parent:e.target.value})}/></div></div><div className="field"><label>Obsah</label><textarea value={article.content} onChange={e=>setArticle({...article,content:e.target.value})}/></div>{article.visibility==='group'&&<div className="field"><label>Skupiny, které článek uvidí</label>{groups.map(g=><label key={g.id} style={{display:'flex',gap:8,alignItems:'center'}}><input type="checkbox" checked={article.groupIds.includes(g.id)} onChange={()=>toggleGroup(g.id)}/>{g.name}</label>)}</div>}<button className="btn" disabled={busy} onClick={saveArticle}>Uložit článek</button></div>
    <div className="panel"><h2>Skupiny</h2>{groups.map(g=><div key={g.id} className="card"><strong>{g.name}</strong><p>{g.description||'Bez popisu.'}</p></div>)}{groups.length===0&&<p>Zatím žádné skupiny.</p>}</div>
    <div className="panel"><h2>Články</h2>{articles.slice(0,80).map(a=><div key={a.id} className="card"><strong>{a.title}</strong><p><span className="tag">{a.visibility}</span> <span className="tag">{a.category}</span></p></div>)}</div>
  </div>
}
