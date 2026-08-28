import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { getSession } from '../../../../lib/auth';
import { query } from '../../../../lib/db';

const hash = (s:string) => crypto.createHash('sha256').update(s.trim()).digest('hex');
export async function POST(req:Request){
  const user = await getSession();
  if (!user) return NextResponse.json({error:'Přihlas se přes Discord.'},{status:401});
  const {code} = await req.json();
  if (!code) return NextResponse.json({error:'Chybí kód.'},{status:400});
  const r = await query<any>('SELECT id,name FROM groups WHERE code_hash=$1',[hash(code)]);
  if (!r.rows[0]) return NextResponse.json({error:'Kód nebyl rozpoznán.'},{status:404});
  await query('INSERT INTO group_members(user_id,group_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[user.id,r.rows[0].id]);
  return NextResponse.json({ok:true,group:r.rows[0].name});
}
