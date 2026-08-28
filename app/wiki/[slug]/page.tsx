import Link from 'next/link';
import Shell from '../../../components/Shell';
import { allPages, getStaticPage } from '../../../lib/content';
import { getArticle } from '../../../lib/db';
import { getSession } from '../../../lib/auth';

export function generateStaticParams(){ return allPages.map(p=>({slug:p.slug})); }

export default async function WikiPage({params}:{params:{slug:string}}){
  const user=await getSession();
  const staticPage=getStaticPage(params.slug);
  const article=await getArticle(params.slug,user?.id,staticPage);
  if(!article) return <Shell><div className="panel"><h1>Stránka nebyla nalezena</h1><p>Toto heslo zatím neexistuje.</p></div></Shell>;
  return <Shell>
    <article className="article">
      <div className="breadcrumb"><Link href="/">Aurora</Link><span>›</span><span>{article.category}</span>{article.parent&&<><span>›</span><span>{article.parent}</span></>}</div>
      <div className="eyebrow">{article.category}</div>
      <h1>{article.title}</h1>
      <p className="article-lead">{article.description}</p>
      <div className="meta">Aurora Wiki • {article.visibility==='dm'?'DM ONLY':article.visibility==='group'?'Skupinově odemčené':'Veřejné'}</div>
      {article.locked ? <div className="locked"><strong>🔒 Skrytý obsah</strong><p>Tento článek se odemkne až po objevení příslušné skupiny nebo pomocí DM oprávnění.</p></div> : <div className="prose">
        {article.content.map((x:string,i:number)=><p key={i}>{x}</p>)}
        <h2>Štítky</h2><div className="tag-list">{(article.tags??[]).filter(Boolean).map((t:string)=><span className="tag" key={t}>{t}</span>)}</div>
        <h2>Související stránky</h2><div className="related-grid">{allPages.filter(p=>p.slug!==article.slug && (p.parent===article.title || p.category===article.category)).slice(0,8).map(p=><Link key={p.slug} href={`/wiki/${p.slug}`} className="card"><strong>{p.title}</strong><p>{p.description}</p></Link>)}</div>
      </div>}
    </article>
  </Shell>;
}
