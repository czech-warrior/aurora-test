import { notFound } from 'next/navigation';
import Shell from '../../../components/Shell';
import { races, slugify } from '../../../lib/wiki';
import { getArticle } from '../../../lib/db';
import { getSession } from '../../../lib/auth';
export async function generateStaticParams(){ return races.map(name=>({slug:slugify(name)})); }
export default async function RacePage({params}:{params:{slug:string}}){
  const name=races.find(x=>slugify(x)===params.slug); if(!name) notFound();
  const user=await getSession(); const article=await getArticle(slugify(name),user?.id);
  return <Shell><article className="article"><div className="eyebrow">RASY • AURORA</div><h1>{name}</h1><div className="meta">Rasa • profil světa</div>{article?.locked?<div className="locked">🔒 Tento profil je skrytý.</div>:<div className="prose"><p>{article?.content}</p><h2>Profil rasy</h2><p>Původ • Kultura • Území • Společnost • Jazyky • Náboženství • Schopnosti • D&D 5e adaptace • Známé postavy</p></div>}</article></Shell>
}
