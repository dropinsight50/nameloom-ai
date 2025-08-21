# NameLoom.ai Web

A React + Vite web app for NameLoom.ai that connects to an n8n webhook to generate brandable business names.

## Prerequisites
- Node.js 18+
- npm, pnpm, or yarn

## Setup
1. Install dependencies:
   - npm: `npm install`
   - pnpm: `pnpm install`
   - yarn: `yarn`

2. Configure environment:
   - Create `.env` and set your webhook URL.

```
VITE_N8N_WEBHOOK_URL=https://your-n8n-instance/webhook/xxxxxxxx
```

3. Run dev server:
```
npm run dev
```

4. Build for production:
```
npm run build
```

5. Preview production build:
```
npm run preview
```

## Netlify Deployment
- Includes `netlify.toml` with standard Vite settings.
- Set environment variable `VITE_N8N_WEBHOOK_URL` in Netlify.
- Connect your GitHub repo and deploy.

## n8n Webhook Contract
- Request body JSON fields:
  - `brandPurpose`, `targetAudience`, `brandTone`, `industry`, `nameStyle`, `domainPreference`
- Response example:
```json
{
  "suggestions": [
    { "name": "Lumoria", "domain": "lumoria.com", "score": 0.92 },
    { "name": "Brandloom", "domain": "brandloom.ai", "score": 0.88 }
  ]
}
```
- The UI accepts either an array or `{ suggestions: [] }`.

