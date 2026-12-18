<p align="center">
  <img src="docs/hero.png" alt="Strade Pulite Firenze: la mappa con la via selezionata e la prossima pulizia" width="100%">
</p>

<h1 align="center">Strade Pulite · Firenze</h1>

<p align="center">
  Quando passa la pulizia strade nella tua via a Firenze: mappa, orari per tratto, promemoria sul calendario e segnalazioni.
</br>
<strong>Stack:</strong> SvelteKit 3 · Svelte 5 · TypeScript · Tailwind CSS 4 · MapLibre GL · Upstash Redis · Vercel
</p>

<p align="center">
  <a href="LICENSE.md"><img alt="Licenza: PolyForm Noncommercial" src="https://img.shields.io/badge/licenza-PolyForm%20Noncommercial-a6192e"></a>
  <a href="https://opendata.comune.fi.it/page_dataset_show?id=pulizia-strade"><img alt="Dati: CC BY-NC-SA 4.0" src="https://img.shields.io/badge/dati-CC%20BY--NC--SA%204.0-5b2a86"></a>
  <img alt="SvelteKit 3" src="https://img.shields.io/badge/SvelteKit-3-ff3e00?logo=svelte&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white">
  <img alt="Vercel" src="https://img.shields.io/badge/deploy-Vercel-000?logo=vercel&logoColor=white">
  <img alt="Lingue" src="https://img.shields.io/badge/lingue-it%20·%20en%20·%20de%20·%20es%20·%20fr-535f67">
  <a href="https://buymeacoffee.com/giovamuge"><img alt="Offrimi un caffè" src="https://img.shields.io/badge/offrimi%20un%20caffè-Buy%20Me%20a%20Coffee-ffdd00?logo=buymeacoffee&logoColor=black"></a>
</p>

> [!IMPORTANT]
> **Progetto non ufficiale**, non affiliato al Comune di Firenze né ad Alia. Usa gli [open data del Comune di Firenze](https://opendata.comune.fi.it/page_dataset_show?id=pulizia-strade), aggiornati ogni settimana: fa sempre fede la segnaletica stradale.

<table>
  <tr>
    <th width="78%">Desktop</th>
    <th width="22%">Telefono</th>
  </tr>
  <tr>
    <td><img src="docs/desktop.gif" alt="Ricerca di una via e apertura del pannello con orari e prossima pulizia, su desktop"></td>
    <td><img src="docs/phone.gif" alt="Apertura di una via su telefono: caricamento, mappa e foglio con la prossima pulizia"></td>
  </tr>
  <tr>
    <td>Cerca una via e vedi quando passa la pulizia, tratto per tratto</td>
    <td>Mappa a tutto schermo e foglio con la prossima pulizia</td>
  </tr>
</table>

## Avvio in locale

Richiede Node.js 22.17+.

```sh
git clone https://github.com/giovamuge/puliziastrade.firenze.git
cd puliziastrade.firenze
npm install
npm run dev   # http://localhost:5173
```

Non serve configurazione: dati e segnalazioni restano in memoria. Per le integrazioni, copia `.env.example` in `.env`.

| Comando          |                       |
| ---------------- | --------------------- |
| `npm run check`  | type check            |
| `npm test`       | unit test             |
| `npm run format` | formatta con Prettier |
| `npm run build`  | build di produzione   |

Test d'integrazione sui dati reali:

```sh
curl -o alia_spazzamenti.json https://datigis.comune.fi.it/json/alia_spazzamenti.json
DATA_FILE=alia_spazzamenti.json npx vitest run pipeline
```

## Configurazione

Tutte facoltative.

| Variabile                                                          | Uso                                        |
| ------------------------------------------------------------------ | ------------------------------------------ |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN`                             | Upstash Redis: cache dati e segnalazioni   |
| `CRON_SECRET`                                                      | protegge `/api/cron/refresh`               |
| `RATE_LIMIT_SALT`                                                  | chiave dell'hash anonimo per il rate limit |
| `PUBLIC_SITE_URL`                                                  | dominio per canonical e sitemap            |
| `PUBLIC_OWNER_NAME`, `PUBLIC_OWNER_EMAIL`                          | titolare nell'informativa privacy          |
| `GITHUB_ISSUES_REPO`, `GITHUB_ISSUES_TOKEN`, `GITHUB_ISSUES_LABEL` | copia le segnalazioni come issue           |

**Deploy:** importa il repository su Vercel, collega Upstash (Redis, piano Free, Francoforte) da _Storage_, imposta le variabili.

**CI:** ogni pull request e ogni push su `main` passano formato, type check, test e build (`.github/workflows/ci.yml`). Vercel pubblica l'anteprima della PR e, dopo il merge, la produzione.

**Release:** da `main` aggiornato, `npm version minor` (o `patch`) e poi `git push --follow-tags`. Il tag `v*` crea la release su GitHub con le note generate dalle PR.

## Sostieni il progetto

Strade Pulite è gratuito e senza pubblicità. Se ti è utile, puoi [offrirmi un caffè](https://buymeacoffee.com/giovamuge): aiuta a coprire hosting e dominio. Il contributo va allo sviluppatore, non al Comune di Firenze.

## Contribuire

Apri una [issue](https://github.com/giovamuge/puliziastrade.firenze/issues) per bug e proposte, poi una pull request da un branch `feat/…` o `fix/…`.

Prima della pull request:

- [ ] `npm run format` (Prettier: tab, doppi apici, 80 colonne)
- [ ] `npm run check && npm test && npm run build` senza errori
- [ ] testi in `src/lib/i18n/`, in tutte e 5 le lingue
- [ ] logica in `src/lib/domain/`, con test `*.test.ts`
- [ ] navigabile da tastiera, contrasti AA in entrambi i temi
- [ ] nuove dipendenze con licenza permissiva (MIT preferita)
- [ ] commit nella forma `feat: …` / `fix: …`

## Licenza

Il codice è distribuito con licenza [PolyForm Noncommercial 1.0.0](LICENSE.md): chiunque può usarlo, modificarlo e ridistribuirlo per scopi non commerciali (uso personale, studio, enti pubblici, associazioni). L'uso commerciale non è consentito. I contributi sono accettati con la stessa licenza.

- Dati: Comune di Firenze / Alia, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- Logo: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), giglio da [Firenze giglio gotico antico](https://commons.wikimedia.org/wiki/File:Firenze_giglio_gotico_antico.svg) di Horemhat
- Mappa: © contributori [OpenStreetMap](https://www.openstreetmap.org/copyright)
