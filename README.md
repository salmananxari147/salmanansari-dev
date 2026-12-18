# Salman Ansari — portfolio

Vite + React portfolio with a page-open intro and an on-site AI assistant.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173/

`npm run dev` and `npm run build` generate `src/generated/knowledge.json` and `api/knowledge.json` from the files in `src/data`. Change a project, skill, education entry, or service, then run dev or build again and the assistant picks it up.

## Environment

| Name | Purpose |
| --- | --- |
| `ANTHROPIC_API_KEY` | Server-only Claude key. Never prefix it with `VITE_`. |
| `ANTHROPIC_MODEL` | Defaults to `claude-haiku-4-5`. |
| `ALLOWED_ORIGIN` | Optional extra origins, comma-separated. Same-host and localhost are already allowed. |

Set `siteUrl` in `src/data/site.js` to the live domain before deploy so canonical tags and `sitemap.xml` use it.

## Deploy

**Vercel (default):** import the repo, set the env vars, and deploy. The function is `api/chat.js`.

**Netlify:** the same function is re-exported from `netlify/functions/chat.js`. `netlify.toml` publishes `dist` and routes `/api/*` to that function. Set the same env vars in the Netlify UI.

## Placeholders to replace

- `public/assets/logo.png`
- `public/assets/profile.svg`
- `public/assets/projects/*.svg`
- Entries marked `PLACEHOLDER` in `src/data/education.js`, `src/data/faq.js`, and `src/data/projects.js`
- `siteUrl` in `src/data/site.js`
