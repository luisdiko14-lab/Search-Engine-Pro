# Search Engine Pro

**Search beyond limits.**

A real server-backed search application. The browser calls a Node.js API and displays results returned by live providers — no fabricated result cards.

## Backend
- Node.js 20+ API: `/api/health`, `/api/search`, `/api/suggest`
- DuckDuckGo live web search fallback requiring no API key
- Optional Brave Search API for structured web, image, video and news results
- OpenStreetMap / Nominatim place search
- Live autocomplete, short-lived caching, upstream timeouts and per-IP rate limiting
- Optional Neon PostgreSQL search-history persistence

## Run locally
```bash
npm install
cp .env.example .env
npm start
```
Open http://localhost:8080.

## Enhanced search and database
Set `BRAVE_SEARCH_API_KEY` to enable Brave's structured web, image, video and news search. Without it, web/news use DuckDuckGo and maps use OpenStreetMap; image/video coverage may be less rich.
Set `DATABASE_URL` to a Neon PostgreSQL connection string to persist search history. The server creates its table and index automatically. Both settings are optional. Never put secrets in browser JavaScript or commit a real `.env` file.

## API
- `GET /api/health`
- `GET /api/search?q=your+query&type=all|images|videos|news|maps`
- `GET /api/suggest?q=your+query`

## Live session
Run the **Run Search Engine Pro** GitHub Actions workflow. It starts the Node backend and publishes it through tunnl.gg. The public URL is temporary and exists only while the runner is active.
