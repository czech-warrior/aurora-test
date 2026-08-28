import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { query } from '../../../../../lib/db';
import { setSession } from '../../../../../lib/auth';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const saved = cookies().get('aurora_oauth_state')?.value;
  if (!code || !state || !saved || state !== saved) return NextResponse.redirect(new URL('/?auth=invalid', req.url));
  cookies().delete('aurora_oauth_state');

  const body = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID || '',
    client_secret: process.env.DISCORD_CLIENT_SECRET || '',
    grant_type: 'authorization_code',
    code,
    redirect_uri: process.env.DISCORD_REDIRECT_URI || new URL('/api/auth/discord/callback',req.url).toString(),
  });
  const tokenRes = await fetch('https://discord.com/api/oauth2/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body,cache:'no-store'});
  if (!tokenRes.ok) return NextResponse.redirect(new URL('/?auth=token_error', req.url));
  const token = await tokenRes.json();
  const userRes = await fetch('https://discord.com/api/v10/users/@me',{headers:{Authorization:`Bearer ${token.access_token}`},cache:'no-store'});
  if (!userRes.ok) return NextResponse.redirect(new URL('/?auth=user_error', req.url));
  const user = await userRes.json();
  const avatar = user.avatar ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128` : null;
  const ownerIds = (process.env.OWNER_DISCORD_IDS || '').split(',').map(s=>s.trim()).filter(Boolean);
  const isOwner = ownerIds.includes(String(user.id));
  const r = await query<any>(`INSERT INTO users (discord_id,username,avatar,is_owner,last_login)
    VALUES ($1,$2,$3,$4,NOW())
    ON CONFLICT (discord_id) DO UPDATE SET username=EXCLUDED.username, avatar=EXCLUDED.avatar, is_owner=EXCLUDED.is_owner, last_login=NOW()
    RETURNING id`,[String(user.id),user.global_name || user.username,avatar,isOwner]);
  await setSession(r.rows[0].id);
  return NextResponse.redirect(new URL('/?auth=success',req.url));
}
