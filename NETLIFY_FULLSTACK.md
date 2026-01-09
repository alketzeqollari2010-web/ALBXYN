# Deploy i plotë në Netlify (Frontend + Backend Functions)

Ky dokument shpjegon se si të përdorësh Netlify për të hostuar **ALBXYN** si një zgjidhje full-stack: statik frontend + serverless backend (Functions).

## Përparësitë
- Nuk ke nevojë për server të veçantë (Render/Railway)
- API key vendoset në Environment Variables të Netlify
- Endpoint-et `/api/*` do të proxyojnë funksionet tuaja

## Hapat

1. Siguro që repo është në GitHub (https://github.com/alketzeqollari2010-web/ALBXYN)
2. Shko në Netlify → **New site from Git** → Zgjidh GitHub repo `ALBXYN`
3. Në konfigurimin e deploy:
   - **Build command**: `npm install && npm run build` (nëse ke build step) — në këtë projekt nuk kemi build step për frontend statik, mund ta lësh bosh
   - **Publish directory**: `.`

4. Para deploy, vendos environment variables në Netlify site settings:
   - `OPENAI_API_KEY` = `sk-...`

5. Netlify do të marrë `netlify/functions/*` dhe do të krijojë funksionet. Sigurohu që `netlify.toml` përmban:

```
[build]
  command = "npm install && npm start"
  publish = "."
  functions = "netlify/functions"
```

6. Pasi deploy të përfundojë, testoi endpoint lokal:

```bash
# Testo funksionin me curl
curl -X POST https://<your-netlify-site>.netlify.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"pyetja":"Përshëndetje, çfarë është ALBXYN?"}'
```

## Vërejtje
- Përdor limitet e OpenAI me kujdes (429 errors). Netlify Functions kanë kohëzgjatje dhe limits.
- Nëse ke përdorim të lartë, konsidero të hostosh backend në një shërbim të dedikuar (Render/Railway/Vercel).

---

Kjo është zgjidhja më praktike për të pasur frontend+backend brenda Netlify pa ekspozuar API key.