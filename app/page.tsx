import Link from 'next/link';
import Shell from '../components/Shell';
import { races } from '../lib/wiki';
import { allPages } from '../lib/content';
import { getSession } from '../lib/auth';

export default async function Home(){
  const user=await getSession();
  const cards=[
    ['Svět a Lore','Kartografie, historie, národy, náboženství a kosmologie','svet-a-lore'],
    ['Bestiář a Výbava','Monstra, draci, předměty a 1d100 tabulky','bestiar-a-vybava'],
    ['Fakce a Společnost','Organizace, státy, řády a společenská pravidla','fakce-a-spolecnost'],
    ['DM a Herní systémy','D&D 5e, magie, pravidla a nástroje pro DM','dm-a-herni-systemy'],
  ];
  const byTitle=(t:string)=>allPages.find(p=>p.title===t)?.slug ?? 'aurora';
  return <Shell>
    <section className="hero"><div className="eyebrow">AURORA • WORLD CORE</div><h1>Vítejte v Auroře.</h1><p>Kompletní start světa pro Dungeons & Dragons 5e. Objevuj kontinenty, rasy, historii, kosmologii, magii a tajemství, která se během kampaní postupně odhalují.</p>{!user&&<p><a className="discord-btn" href="/api/auth/discord">Přihlásit se přes Discord</a></p>}</section>
    <section className="section-head"><div className="eyebrow">HLAVNÍ OBLASTI</div><h2>Začni objevovat</h2></section>
    <div className="grid feature-grid">{cards.map(([t,d,s])=><Link href={`/wiki/${s}`} className="card feature-card" key={s}><span className="feature-kicker">AURORA</span><h3>{t}</h3><p>{d}</p></Link>)}</div>
    <section className="section-head"><div className="eyebrow">PRINCIP SVĚTA</div><h2>Základní pravidla</h2></section>
    <div className="grid">{['Jak funguje svět','Fungování ras a národů','Pravidla společnosti','Fungování světa a jeho zákonitostí','Základní principy D&D 5e adaptace','Co je možné'].map(t=><Link className="card" key={t} href={`/wiki/${byTitle(t)}`}><h3>{t}</h3><p>Výchozí principy pro hráče a DM.</p></Link>)}</div>
    <section className="section-head"><div className="eyebrow">RASY</div><h2>{races.length} hlavních ras</h2></section>
    <div className="tag-cloud">{races.map(r=><Link className="tag" key={r} href={`/wiki/${byTitle(r)}`}>{r}</Link>)}</div>
    <footer>AURORA • vlastní wiki • D&D 5e • {allPages.length} připravených hesel</footer>
  </Shell>;
}
