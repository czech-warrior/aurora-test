import Shell from '../../components/Shell';
import { getSession } from '../../lib/auth';
import { query } from '../../lib/db';
export default async function Profile(){
  const user=await getSession();
  if(!user) return <Shell><div className="panel"><h1>Přihlášení</h1><p>Pro vstup do profilu a odemykání skupin se přihlas přes Discord.</p><a className="discord-btn" href="/api/auth/discord">Přihlásit přes Discord</a></div></Shell>;
  const groups=(await query<any>('SELECT g.name FROM groups g JOIN group_members gm ON gm.group_id=g.id WHERE gm.user_id=$1 ORDER BY g.name',[user.id])).rows;
  return <Shell><div className="profile"><div className="panel"><div className="eyebrow">PROFILE</div><h1>{user.username}</h1><p>Discord ID: {user.discord_id}</p><div>{user.is_owner&&<span className="tag">OWNER</span>} <span className="tag">Aurora Explorer</span></div></div><div className="panel"><h2>Objevené skupiny</h2>{groups.length?groups.map(g=><span key={g.name} className="tag" style={{marginRight:8}}>{g.name}</span>):<p>Zatím žádné. Skupinový kód získáš objevením tajemství.</p>}</div><div className="panel"><h2>Odemknout skupinu</h2><p>Na stránce níže zadej kód, který jsi objevil.</p><a className="btn" href="/profil/odemykani">Odemknout kód</a></div><p><a href="/api/auth/logout">Odhlásit se</a></p></div></Shell>
}
