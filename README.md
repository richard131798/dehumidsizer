# DehumidSizer

Calculate exact 2019 DOE pint capacity, cold-basement derating, and monthly kWh cost for 10 verified dehumidifiers.

**Live Web App:** [https://dehumidsizer.com/](https://dehumidsizer.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://dehumidsizer.com/mcp` (server card: `https://dehumidsizer.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://dehumidsizer.com/
