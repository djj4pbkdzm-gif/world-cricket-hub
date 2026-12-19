# World Cricket Hub

A responsive Next.js starter for a global cricket website.

## Local development
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Sportmonks Cricket API token to `SPORTMONKS_API_TOKEN`.
5. Run `npm run dev` and open http://localhost:3000.

## Deploy
Import this repository into Vercel and add `SPORTMONKS_API_TOKEN` under Project Settings → Environment Variables.

## Important
- The live match endpoint is only active after a valid Sportmonks subscription/token is configured.
- Confirm your Sportmonks plan includes the competitions you intend to display and permits your intended redistribution, caching and mobile use.
- This starter is not yet a complete production service. Add monitoring, rate limiting, centralized ingestion/caching, error reporting, tests, privacy/terms pages and content/media licensing before public commercial launch.
- Never commit API keys or other secrets to GitHub.
