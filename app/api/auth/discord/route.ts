import crypto from 'crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const state = crypto.randomBytes(24).toString('base64url');
  cookies().set('aurora_oauth_state', state, { httpOnly:true, secure:process.env.NODE_ENV==='production', sameSite:'lax', path:'/', maxAge:600 });
  const url = new URL('https://discord.com/oauth2/authorize');
  url.searchParams.set('response_type','code');
  url.searchParams.set('client_id',process.env.DISCORD_CLIENT_ID || '');
  url.searchParams.set('scope','identify');
  url.searchParams.set('state',state);
  url.searchParams.set('redirect_uri',process.env.DISCORD_REDIRECT_URI || new URL('/api/auth/discord/callback',req.url).toString());
  return NextResponse.redirect(url);
}
