import type { INodeType, INodeTypeDescription, INodePropertyOptions } from 'n8n-workflow';

const ACTOR_OPTIONS: INodePropertyOptions[] = [
	{ name: 'YouTube Transcript, Chapters & RAG ($2.49/1k) [Live]', value: 'clearstream~youtube-transcript-chapters-mcp' },
	{ name: 'LinkedIn Jobs Real-Time API ($1.20/1k, +$0.50 detail) [Live]', value: 'clearstream~linkedin-jobs-realtime-api' },
	{ name: 'Google Ads Transparency API ($2.25/1k) [Live]', value: 'clearstream~google-ads-transparency-api' },
	{ name: 'LinkedIn Company Profile & Website Emails ($2.90/1k) [Live]', value: 'clearstream~linkedin-company-scraper-api' },
	{ name: 'YouTube Channel & 10x Viral Outliers ($0.99/1k) [Live]', value: 'clearstream~youtube-channel-search-api' },
	{ name: 'Sitemap, llms.txt & RAG Markdown Crawler ($2.90/1k) [Live]', value: 'clearstream~sitemap-llms-markdown-crawler-api' },
	{ name: 'Shopify Store Products, Best-Sellers & Lead Intel ($0.79/1k) [Live]', value: 'clearstream~shopify-store-products-intel-api' },
	{ name: 'SEC EDGAR Filings, Form 4 XML & XBRL Ratios ($2.25/1k) [Live]', value: 'clearstream~sec-edgar-filings-rag-api' },
	{ name: '6-in-1 ATS Tech Jobs Boards ($3.50/1k) [Live]', value: 'clearstream~ats-tech-jobs-boards-api' },
	{ name: 'Technical SEO, Schema & AI-Search GEO Audit ($4.90/1k) [Live]', value: 'clearstream~seo-technical-audit-ai-api' },
	{ name: 'YouTube Comments & AI Sentiment ($1.49/1k)', value: 'clearstream~youtube-comments-replies-api' },
	{ name: 'Google Trends Real-Time & Breakout Queries ($4.50/1k)', value: 'clearstream~google-trends-realtime-api' },
	{ name: 'Website Contacts, Tech Stack & Markdown ($2.50/1k)', value: 'clearstream~website-contact-tech-markdown-api' },
	{ name: 'Google News Crisis, Events & URL Decoder ($2.50/1k)', value: 'clearstream~google-news-realtime-api' },
	{ name: 'LinkedIn Ad Library & EU Spend Intel ($2.20/1k)', value: 'clearstream~linkedin-ad-library-api' },
	{ name: 'Reddit Posts, Comments & Buyer Intent ($1.39/1k)', value: 'clearstream~reddit-posts-comments-search-api' },
	{ name: 'YouTube Shorts & Viral Velocity ($2.90/1k)', value: 'clearstream~youtube-shorts-viral-api' },
	{ name: 'Amazon Products, Deals & Reviews ($3.90/1k)', value: 'clearstream~amazon-reviews-products-api' },
	{ name: 'Email Verifier MX, SPF, DMARC & Gateway ($0.69/1k)', value: 'clearstream~email-verifier-smtp-mx-api' },
	{ name: 'App Store & Google Play Reviews ($0.09/1k)', value: 'clearstream~appstore-googleplay-reviews-api' },
];

export class ClearstreamData implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Clearstream Data APIs',
		name: 'clearstreamData',
		icon: 'file:clearstream.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["actor"]}}',
		description:
			'Run any of the 20 Clearstream pure-HTTP (256 MB, zero-login, $0.09-$4.90/1k) Apify Data APIs synchronously.',
		defaults: {
			name: 'Clearstream Data APIs',
		},
		usableAsTool: true,
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'clearstreamApifyApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.apify.com/v2',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Actor',
				name: 'actor',
				type: 'options',
				noDataExpression: false,
				options: ACTOR_OPTIONS,
				default: 'clearstream~youtube-transcript-chapters-mcp',
				required: true,
				description: 'Select which Clearstream pure-HTTP Apify Actor to execute',
			},
			{
				displayName: 'Input JSON',
				name: 'inputJson',
				type: 'json',
				default: '{}',
				required: true,
				description: 'JSON input matching the selected Clearstream Actor input schema',
				routing: {
					request: {
						method: 'POST',
						url: '=/acts/{{$parameter["actor"]}}/run-sync-get-dataset-items?clean=true&timeout=120',
						body: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
					},
				},
			},
		],
	};
}
