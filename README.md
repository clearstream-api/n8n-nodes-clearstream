# `n8n-nodes-clearstream`

Official **n8n Community Node** exposing all **20 `@clearstream` pure-HTTP (`256 MB` RAM, zero-login, Standby-ready) Apify Data APIs** (`$0.09–$4.90 / 1k`, `$0` on failed/empty items) natively inside n8n workflows.

> **Status:** 10 Actors are **Live Now** on the public Apify Store (`youtube-transcript-chapters-mcp`, `linkedin-jobs-realtime-api`, `google-ads-transparency-api`, `linkedin-company-scraper-api`, `youtube-channel-search-api`); the remaining 15 are **Rolling Out Dec 9–11**.

## Installation (npm — Official n8n Community Node)

Install directly inside n8n via **Settings → Community Nodes → Install → `n8n-nodes-clearstream`**, or via CLI (`npm install n8n-nodes-clearstream`).

### Local GitHub Development:

```bash
git clone https://github.com/clearstream-api/clearstream-apify-mcp-templates.git
cd clearstream-apify-mcp-templates/packages/n8n-nodes-clearstream
npm run build
npm link

mkdir -p ~/.n8n/custom
cd ~/.n8n/custom
npm init -y 2>/dev/null || true
npm link n8n-nodes-clearstream
```

Then restart n8n and search for **Clearstream Data APIs (Apify)** in the node picker.

> **Zero-Install Alternative:** You can import any of the 8 ready-to-use workflows in [`../../n8n/`](../../n8n/) directly into n8n Cloud or self-hosted n8n using standard built-in **HTTP Request** nodes (no custom node installation required).

## Credentials

Create a **Clearstream Apify API** credential using your Apify API token (`$5/mo` free usage at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations)).

## Included 20 Actors (`$0.09–$4.90 / 1k`)

- **Live Now (5):** YouTube Transcripts & RAG (`$2.49/1k`), LinkedIn Jobs (`$1.20/1k`, `+$0.50` detail), Google Ads Transparency (`$2.25/1k`), LinkedIn Company Profiles (`$2.90/1k`), YouTube Channel & Search (`$0.99/1k`)
- **Rolling Out Dec 9–11 (15):** YouTube Comments (`$1.49/1k`), Google Trends (`$4.50/1k`), Website Contacts/Tech/Markdown (`$2.50/1k`), Google News (`$2.50/1k`, `+$1.00` decode), LinkedIn Ad Library (`$2.20/1k`, `+$0.80` detail), Reddit Posts & Comments (`$1.39/1k`), YouTube Shorts (`$2.90/1k`), Amazon Products & Reviews (`$3.90/1k`, `$1.90/1k` reviews), Email Verifier MX/SPF/DMARC/SMTP (`$0.69/1k`, `enableSmtpCheck: false` default), 6-in-1 ATS Tech Jobs Boards — Greenhouse, Lever, Ashby, Workable, SmartRecruiters & Remotive (`$3.50/1k`), App Store & Google Play Reviews (`$0.09/1k`), Technical SEO & AI Audit (`$4.90/1k`), Sitemap & LLM Markdown Crawler (`$2.90/1k`), SEC EDGAR Filings & XBRL (`$2.25/1k`), Shopify Store Products & Apps Intel (`$0.79/1k`)

Storefront & docs: https://apify.com/clearstream
