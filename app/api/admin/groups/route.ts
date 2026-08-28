import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { getSession } from '../../../../lib/auth';
import { query } from '../../../../lib/db';
const hash = (s:string) => crypto.createHash('sha256').update(s.trim()).digest('hex');
const slugify = (s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export async function POST(req:Request){
  const user=await getSession(); if(!user?.is_owner) return NextResponse.json({error:'Forbidden'},{status:403});
  const {name,description,code}=await req.json(); if(!name||!code) return NextResponse.json({error:'Vyplň název a kód.'},{status:400});
  await query('INSERT INTO groups(name,slug,description,code_hash) VALUES($1,$2,$3,$4) ON CONFLICT(name) DO NOTHING',[name,slugify(name),description||'',hash(code)]);
  return NextResponse.json({ok:true});
}
