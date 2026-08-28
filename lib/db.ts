import { Pool, QueryResult } from 'pg';
import { races, navTree, slugify } from './wiki';

const globalForDb = globalThis as unknown as { auroraPool?: Pool };
export const pool = globalForDb.auroraPool ?? new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : undefined,
});
if (process.env.NODE_ENV !== 'production') globalForDb.auroraPool = pool;

let initialized = false;

async function exec(sql: string, params: unknown[] = []) {
  return pool.query(sql, params);
}

function flattenTitles() {
  const pages: { title:string; category:string; parent:string|null }[] = [];
  for (const cat of navTree) {
    for (const sub of cat.children) {
      pages.push({ title: sub.title, category: cat.title, parent: null });
      for (const child of sub.children) pages.push({ title: child, category: cat.title, parent: sub.title });
    }
  }
  return pages;
}

function introFor(title: string, parent?: string | null) {
  if (title === 'Aurora') return `Aurora je vlastní fantasy svět pro Dungeons & Dragons 5e. Je určený pro kampaně, objevování, tvorbu vlastního lore a postupné odhalování tajemství.`;
  if (title === 'Rasy') return `Aurora obsahuje rozmanité rasy a kultury. Jednotlivé rasy mají vlastní historii, území, společenské zvyklosti a vztahy.`;
  if (title === 'Historie') return `Historie Aurory je rozdělená do velkých é r. Začíná dávno před rokem 0 a může být v průběhu vývoje světa dále přepisována.`;
  return `Tato stránka je součástí světa Aurora. Zde se budou shromažďovat podrobnosti o tématu „${title}“.${parent ? ` Patří pod sekci „${parent}“.` : ''}`;
}

export async function ensureDb() {
  if (initialized && process.env.NODE_ENV !== 'development') return;
  await exec(`CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    discord_id TEXT UNIQUE NOT NULL,
    username TEXT NOT NULL,
    avatar TEXT,
    is_owner BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_login TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
  CREATE TABLE IF NOT EXISTS groups (
    id SERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    code_hash TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
  CREATE TABLE IF NOT EXISTS group_members (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    group_id INTEGER NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, group_id)
  );
  CREATE TABLE IF NOT EXISTS articles (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    parent TEXT,
    content TEXT NOT NULL,
    visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public','group','dm')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
  CREATE TABLE IF NOT EXISTS article_groups (
    article_id INTEGER NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
    group_id INTEGER NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    PRIMARY KEY(article_id, group_id)
  );`);

  const ownerIds = (process.env.OWNER_DISCORD_IDS || '').split(',').map(s=>s.trim()).filter(Boolean);
  for (const id of ownerIds) {
    await exec(`UPDATE users SET is_owner = TRUE WHERE discord_id = $1`, [id]);
  }

  const seedPages = [
    { title:'Aurora', category:'SVĚT A LORE', parent:null, content:introFor('Aurora') },
    { title:'Úvod', category:'SVĚT A LORE', parent:null, content:'Vítejte v Auroře. Tato stránka je výchozím bodem pro objevování světa.' },
    ...flattenTitles().map(x => ({ ...x, content: introFor(x.title, x.parent) })),
    ...races.map(name => ({ title:name, category:'SVĚT A LORE', parent:'Rasy', content:`${name} jsou jednou z ras Aurory. Tato stránka bude obsahovat jejich původ, kulturu, území, společnost, schopnosti, jazyky a D&D 5e adaptaci.` })),
  ];

  for (const p of seedPages) {
    const slug = slugify(p.title);
    await exec(`INSERT INTO articles (slug,title,category,parent,content)
      VALUES ($1,$2,$3,$4,$5)
      ON CONFLICT (slug) DO NOTHING`, [slug,p.title,p.category,p.parent,p.content]);
  }

  initialized = true;
}

export async function query<T=any>(sql:string, params:unknown[] = []):Promise<QueryResult<T>> {
  await ensureDb();
  return exec(sql,params) as Promise<QueryResult<T>>;
}

export async function getArticle(slug:string, userId?:number) {
  const result = await query<any>(`SELECT a.*, ARRAY_REMOVE(ARRAY_AGG(ag.group_id), NULL) AS group_ids
    FROM articles a LEFT JOIN article_groups ag ON ag.article_id=a.id
    WHERE a.slug=$1 GROUP BY a.id`, [slug]);
  const article = result.rows[0];
  if (!article) return null;
  if (article.visibility === 'public') return article;
  if (!userId) return { ...article, locked: true };
  const user = await query<any>(`SELECT is_owner FROM users WHERE id=$1`, [userId]);
  if (user.rows[0]?.is_owner) return article;
  if (article.visibility === 'dm') return { ...article, locked: true };
  const allowed = await query<any>(`SELECT 1 FROM group_members gm JOIN article_groups ag ON ag.group_id=gm.group_id WHERE gm.user_id=$1 AND ag.article_id=$2 LIMIT 1`, [userId,article.id]);
  return allowed.rows.length ? article : { ...article, locked: true };
}

export async function getUserByDiscordId(discordId:string) {
  const r = await query<any>(`SELECT * FROM users WHERE discord_id=$1`, [discordId]);
  return r.rows[0] || null;
}
