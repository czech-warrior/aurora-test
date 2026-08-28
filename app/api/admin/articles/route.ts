import { NextResponse } from 'next/server';
import { getSession } from '../../../../lib/auth';
import { query } from '../../../../lib/db';
import { slugify } from '../../../../lib/wiki';
export async function POST(req:Request){
  const user=await getSession(); if(!user?.is_owner) return NextResponse.json({error:'Forbidden'},{status:403});
  const {title,content,category,parent,visibility,groupIds} = await req.json();
  if(!title || !content) return NextResponse.json({error:'Chybí název nebo obsah.'},{status:400});
  const r=await query<any>(`INSERT INTO articles(slug,title,category,parent,content,visibility,updated_at)
    VALUES($1,$2,$3,$4,$5,$6,NOW()) ON CONFLICT(slug) DO UPDATE SET title=EXCLUDED.title,category=EXCLUDED.category,parent=EXCLUDED.parent,content=EXCLUDED.content,visibility=EXCLUDED.visibility,updated_at=NOW() RETURNING id`,[slugify(title),title,category||'SVĚT A LORE',parent||null,content,visibility||'public']);
  if (Array.isArray(groupIds)) {
    await query('DELETE FROM article_groups WHERE article_id=$1',[r.rows[0].id]);
    for(const gid of groupIds) await query('INSERT INTO article_groups(article_id,group_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[r.rows[0].id,gid]);
  }
  return NextResponse.json({ok:true,slug:slugify(title)});
}
