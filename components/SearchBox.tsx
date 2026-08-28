'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { allPages } from '../lib/content';
export default function SearchBox(){
 const [q,setQ]=useState(''); const results=useMemo(()=>{const s=q.trim().toLowerCase(); if(s.length<2)return []; return allPages.filter(p=>`${p.title} ${p.description}`.toLowerCase().includes(s)).slice(0,8)},[q]);
 return <div className="search-wrap"><div className="searchbox"><span>⌕</span><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Hledat v Auroře…" aria-label="Hledat v Auroře"/></div>{results.length>0&&<div className="search-results">{results.map(r=><Link href={`/wiki/${r.slug}`} onClick={()=>setQ('')} key={r.slug}><strong>{r.title}</strong><span>{r.description}</span></Link>)}</div>}</div>
}
