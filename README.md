# FINSURIA – web

One-page web pro FINSURIA s.r.o. (poradenství SVJ k úsporám energií a investicím).
Běží jako **Cloudflare Worker se statickými soubory**. Formulář zpracovává tentýž Worker, žádná služba třetí strany.

```
public/          statický web (index.html, styles.css, app.js, favicon, 404)
src/worker.js    API formuláře + servírování webu
migrations/      schéma tabulky poptávek (D1)
wrangler.jsonc   konfigurace Workeru
```

## Lokálně

```bash
npm install
npx wrangler d1 execute DB --local --file migrations/0001_poptavky.sql   # jen poprvé
npm run dev        # http://localhost:8787
```

## Nasazení

V Cloudflare dashboardu **Workers & Pages → Create → Import a repository** → `vojtechsvoboda-cz/finsuria`.
Build command nechat prázdný, deploy command `npx wrangler deploy`. Každý push do `main` se nasadí sám.

## Formulář – jak to funguje

`POST /api/poptavka` poptávku zvaliduje a:

1. **uloží ji do D1** `finsuria-poptavky` (tabulka `poptavky`) – funguje hned, je to záloha, aby se nic neztratilo,
2. **pošle e-mail** přes Cloudflare Email Service – zapne se až po krocích níže.

Ochrana proti spamu: skryté pole (honeypot), minimální doba vyplnění, kontrola Originu, volitelně Turnstile.

Přehled poptávek: dashboard → **Storage & Databases → D1 → finsuria-poptavky → Console**:

```sql
SELECT * FROM poptavky ORDER BY id DESC;
```

## E-maily

Poptávky chodí na **info@finsuria.cz** (odesílatel web@finsuria.cz, „Odpovědět“ jde rovnou tazateli).
Nastavení je ve `wrangler.jsonc` (`send_email` + `LEAD_TO` / `LEAD_FROM`). Víc adres: oddělit čárkou v `LEAD_TO`
a doplnit je i do `allowed_destination_addresses`.

## Indexace

`robots.txt`, `sitemap.xml`, canonical, Open Graph náhled (`og.png`) a strukturovaná data jsou v repu.
www.finsuria.cz se přesměruje na finsuria.cz, adresa *.workers.dev má `noindex`.

## Turnstile (volitelné)

Dashboard → **Turnstile → Add widget** pro `finsuria.cz` → site key dát do `vars.TURNSTILE_SITE_KEY`,
secret key do **Settings → Variables and Secrets** Workeru jako `TURNSTILE_SECRET_KEY`.
Bez nich formulář funguje dál, jen bez tohoto ověření.

## Co ještě chybí od klienta

- logo / barvy (zatím typografický logotyp „finsuria“ s červenými tečkami)
- údaje do patičky (IČO, sídlo, kontakt), případně fotky
