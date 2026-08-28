import Link from 'next/link';
import { getSession } from '../lib/auth';
import { navTree, slugify } from '../lib/wiki';
import SearchBox from './SearchBox';

function href(title:string){ return `/wiki/${slugify(title)}`; }

export default async function Shell({children}:{children:React.ReactNode}){
  const user=await getSession();
  return <div className="app">
    <header className="topbar">
      <Link href="/" className="brand"><span className="brand-mark">A</span><span>AURORA</span></Link>
      <SearchBox />
      <div className="top-actions">
        {user ? <><Link href="/profil" className="user-pill">{user.avatar && <img src={user.avatar} alt=""/>}<span>{user.username}</span></Link>{user.is_owner && <Link href="/admin" className="admin-pill">ADMIN</Link>}<a href="/api/auth/logout" className="logout">Odhlásit</a></> : <a href="/api/auth/discord" className="discord-btn">Přihlásit přes Discord</a>}
      </div>
    </header>
    <div className="shell">
      <aside className="sidebar">
        <Link href="/" className="home-link">⌂ Domů</Link>
        {navTree.map((cat)=><section key={cat.title} className="nav-section">
          <div className="nav-title">{cat.title}</div>
          {cat.children.map(sub=><div key={sub.title} className="nav-group">
            <Link href={href(sub.title)}>{sub.title}</Link>
            <div className="nav-children">{sub.children.map(ch=><Link key={ch} href={href(ch)}>{ch}</Link>)}</div>
          </div>)}
        </section>)}
      </aside>
      <main className="content">{children}<footer>AURORA • vlastní wiki • D&D 5e</footer></main>
    </div>
  </div>
}
