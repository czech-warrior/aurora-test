# Aurora Wiki

Vlastní wiki webapp světa **Aurora** pro GitHub → Vercel.

## Obsah

- Home / World Core
- kompletní navigace světa
- 22 hlavních ras Aurory
- základní principy světa
- historie od Éry Bezčasí po rok 0
- kosmologie a magie
- bestiář, výbava, artefakty a dědictví
- frakce, státy, organizace a společnost
- D&D 5e adaptace
- DM centrum a generátory
- vyhledávání napříč připravenými hesly
- Discord OAuth2 přihlášení
- skupiny a odemykání tajného obsahu
- DM ONLY obsah
- admin CMS pro články a skupiny

## Technologie

Next.js 14 + React + TypeScript + PostgreSQL (`pg`).

## Vercel

1. Nahraj repository na GitHub.
2. Importuj repo do Vercelu.
3. Nastav `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `DISCORD_REDIRECT_URI`, `AURORA_SESSION_SECRET`, `OWNER_DISCORD_IDS`, `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`.
4. V Discord Developer Portal nastav redirect na `/api/auth/discord/callback`.
5. Redeploy po změně environment variables.

## Lokálně

```bash
npm install
npm run dev
```

Veřejná část wiki funguje i bez `DATABASE_URL`; databáze je potřeba pro Discord účty, skupiny, odemykání a admin správu.
