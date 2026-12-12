# `n8n-nodes-clearstream`

Official **n8n Community Node** (`usableAsTool: true` for n8n AI Agents) exposing all **20 `@clearstream` pure-HTTP (`256 MB` RAM, zero-login, Standby-ready) Apify Data APIs** (`$0.09–$4.90 / 1k`, `$0` on failed/empty items) natively inside n8n workflows.

> **Status:** **All 20 Actors are Live Now** on the public Apify Store (`https://apify.com/clearstream`). Every free Apify account includes **$5/mo free usage** (no credit card required).

## Installation (npm — Official n8n Community Node)

Install directly inside n8n via **Settings → Community Nodes → Install → `n8n-nodes-clearstream`**, or via CLI (`npm install n8n-nodes-clearstream`).

### Local GitHub Development:

```bash
git clone https://github.com/clearstream-api/n8n-nodes-clearstream.git
cd n8n-nodes-clearstream
npm install && npm run build
npm link

mkdir -p ~/.n8n/custom
cd ~/.n8n/custom
npm init -y 2>/dev/null || true
npm link n8n-nodes-clearstream
```

Then restart n8n and search for **Clearstream Data APIs** in the node picker (or attach **Clearstream Data APIs Tool** directly to any n8n **AI Agent** node).

> **Zero-Install Alternative:** Import any of the 8 ready-to-use workflows in [`clearstream-apify-mcp-templates/n8n`](https://github.com/clearstream-api/clearstream-apify-mcp-templates/tree/main/n8n) directly into n8n Cloud or self-hosted n8n using standard built-in **HTTP Request** nodes.

## Credentials

Create a **Clearstream Apify API** credential using your Apify API token (`$5/mo` free usage at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations)).

## Included 20 Actors (`$0.09–$4.90 / 1k`)

- **All 20 Live Now on Apify Store:**
  - YouTube Transcripts, Chapters & RAG (`$2.49/1k`)
  - LinkedIn Jobs Real-Time (`$1.20/1k`, `+$0.50` detail)
  - Google Ads Transparency (`$2.25/1k`)
  - LinkedIn Company Profiles + Website Emails (`$2.90/1k`)
  - YouTube Channel & Viral Outlier Search (`$0.99/1k`)
  - Sitemap, `llms.txt` & LLM Markdown Crawler (`$2.90/1k`)
  - Shopify Store Products, Apps & Lead Intel (`$0.79/1k`)
  - SEC EDGAR Filings, Form 4 XML & XBRL (`$2.25/1k`)
  - 6-in-1 ATS Tech Jobs Boards — Greenhouse, Lever, Ashby, Workable, SmartRecruiters & Remotive (`$3.50/1k`)
  - Technical SEO, Schema & 2026 AI-Search (GEO) Audit (`$4.90/1k`)
  - YouTube Comments, Nested Replies & AI Sentiment (`$1.49/1k`)
  - Google Trends Breakout & Real-Time (`$4.50/1k`)
  - Website Contacts, 90+ Tech Stack & LLM Markdown (`$2.50/1k`)
  - Google News Crisis & Canonical URL Decoder (`$2.50/1k`, `+$1.00` decode)
  - LinkedIn Ad Library, EU Impressions & Spend (`$2.20/1k`, `+$0.80` detail)
  - Reddit Posts, Comments & Buyer Intent (`$1.39/1k`, `$0.69/1k` comments)
  - YouTube Shorts Viral Outlier (`$2.90/1k`)
  - Amazon Products & Verified Reviews (`$3.90/1k`, `$1.90/1k` reviews)
  - Email Verifier MX/SPF/DMARC/SMTP (`$0.69/1k`, `enableSmtpCheck: false` default)
  - Apple App Store & Google Play Reviews (`$0.09/1k`)

## Also Available for Claude, Cursor & AI Agents

- **MCP Server (npm):** `npx -y clearstream-mcp` ([npm](https://www.npmjs.com/package/clearstream-mcp) · [GitHub](https://github.com/clearstream-api/clearstream-mcp))
- **Agent Skills (`SKILL.md`):** `npx skills add clearstream-api/clearstream-agent-skills` ([GitHub](https://github.com/clearstream-api/clearstream-agent-skills))

Storefront & docs: https://apify.com/clearstream
