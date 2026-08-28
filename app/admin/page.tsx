import { redirect } from 'next/navigation';
import Shell from '../../components/Shell';
import { getSession } from '../../lib/auth';
import { query } from '../../lib/db';
import AdminPanel from './AdminPanel';
export default async function Admin(){
  const user=await getSession(); if(!user?.is_owner) redirect('/');
  const groups=(await query<any>('SELECT id,name,description FROM groups ORDER BY name')).rows;
  const articles=(await query<any>('SELECT id,title,slug,visibility,category FROM articles ORDER BY updated_at DESC LIMIT 100')).rows;
  return <Shell><AdminPanel initialGroups={groups} initialArticles={articles}/></Shell>
}
