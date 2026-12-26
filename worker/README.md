# Google AI Studio Free Tier Proxy ($0 Setup Guide)

This optional Cloudflare Worker enables live **Gemini 2.5 Flash** conversations on your GitHub Pages portfolio at **$0 cost** without exposing your API key in frontend code.

## Guaranteeing $0 Cost
1. **Google AI Studio Free Tier**: Create an API key at https://aistudio.google.com/apikey **without adding a billing card**. If free daily quota is ever reached, Google returns `429` (never bills you), and your site automatically falls back to the built-in Local RAG engine.
2. **Cloudflare Workers Free Tier**: Includes 100,000 free requests/day.
3. **Built-in Abuse Guardrails** (`worker/gemini-proxy.js`):
   - Strict CORS allowlist (`https://jeffersonqu1.github.io`)
   - Per-IP rate limit (`10` requests per `10` minutes)
   - Input length cap (`300` chars) & output token cap (`320` tokens)
   - Prompt locked strictly to Jefferson's portfolio context

## 3-Minute Deployment
1. Go to Cloudflare Dashboard → **Workers & Pages** → **Create Worker** (e.g. `jefferson-resume-ai`).
2. Paste the contents of `worker/gemini-proxy.js` and deploy.
3. In Worker **Settings → Variables and Secrets**, add an encrypted **Secret**:
   - Name: `GEMINI_API_KEY`
   - Value: your Google AI Studio Free Tier API key
4. Copy your Worker URL (e.g. `https://jefferson-resume-ai.<your-subdomain>.workers.dev`).
5. Create a local `.env.production` file in this repo (gitignored or local only — the Worker URL is public; the API key stays secret on Cloudflare):
   ```env
   VITE_AI_PROXY_URL=https://jefferson-resume-ai.<your-subdomain>.workers.dev
   ```
6. Run `npm run deploy` to republish GitHub Pages with Gemini AI active.
