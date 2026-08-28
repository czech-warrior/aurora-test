import { cookies } from 'next/headers';
import crypto from 'crypto';
import { query } from './db';

const COOKIE = 'aurora_session';
function secret() { return process.env.AURORA_SESSION_SECRET || 'dev-only-change-me'; }
function sign(payload:string) { return crypto.createHmac('sha256', secret()).update(payload).digest('base64url'); }
function encode(obj:object) { const p = Buffer.from(JSON.stringify(obj)).toString('base64url'); return `${p}.${sign(p)}`; }
function decode(raw:string) {
  const [p,s] = raw.split('.');
  if (!p || !s || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(sign(p)))) return null;
  try { return JSON.parse(Buffer.from(p,'base64url').toString('utf8')); } catch { return null; }
}

export async function setSession(userId:number) {
  const value = encode({ userId, exp: Date.now()+1000*60*60*24*7 });
  cookies().set(COOKIE,value,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:60*60*24*7});
}
export async function clearSession() { cookies().delete(COOKIE); }
export async function getSession() {
  const raw = cookies().get(COOKIE)?.value;
  if (!raw) return null;
  const data = decode(raw);
  if (!data || data.exp < Date.now()) return null;
  const r = await query<any>('SELECT id, discord_id, username, avatar, is_owner FROM users WHERE id=$1',[data.userId]);
  return r.rows[0] || null;
}
