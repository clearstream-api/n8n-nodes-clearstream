import {
	NodeConnectionTypes,
	type INodePropertyOptions,
	type INodeType,
	type INodeTypeDescription,
} from 'n8n-workflow';

const OPERATION_OPTIONS: INodePropertyOptions[] = [
	{
		name: 'YouTube Transcript, Chapters & RAG',
		value: 'clearstream~youtube-transcript-chapters-mcp',
		description: 'Extract cloud-IP safe YouTube transcripts, chapters, jump links, and RAG chunks ($2.49 per 1,000)',
		action: 'Extract YouTube transcript, chapters and RAG chunks',
	},
	{
		name: 'LinkedIn Jobs Real-Time',
		value: 'clearstream~linkedin-jobs-realtime-api',
		description: 'Fetch cookie-free LinkedIn job listings with USD salaries and 65+ skills ($1.20 per 1,000)',
		action: 'Search LinkedIn jobs in real time',
	},
	{
		name: 'Google Ads Transparency',
		value: 'clearstream~google-ads-transparency-api',
		description: 'Extract active Google Search, Display, and YouTube ads with longevity scores ($2.25 per 1,000)',
		action: 'Fetch Google Ads Transparency creatives',
	},
	{
		name: 'LinkedIn Company Profile & Emails',
		value: 'clearstream~linkedin-company-scraper-api',
		description: 'Enrich company profiles with live website emails, 40+ tech tags, and lead score ($2.90 per 1,000)',
		action: 'Enrich LinkedIn company profile and emails',
	},
	{
		name: 'YouTube Channel & Viral Outliers',
		value: 'clearstream~youtube-channel-search-api',
		description: 'Pull full channel video catalogs with 10x viral outlier ratios and sponsor links ($0.99 per 1,000)',
		action: 'Analyze YouTube channel and viral outliers',
	},
	{
		name: 'Sitemap, llms.txt & Markdown Crawler',
		value: 'clearstream~sitemap-llms-markdown-crawler-api',
		description: 'Crawl sitemaps into clean LLM Markdown, llms.txt, and llms-full.txt ($2.90 per 1,000)',
		action: 'Crawl sitemap to llms.txt and RAG Markdown',
	},
	{
		name: 'Shopify Store Products & Lead Intel',
		value: 'clearstream~shopify-store-products-intel-api',
		description: 'Extract Shopify products, best-seller ranks, 45+ apps, and store emails ($0.79 per 1,000)',
		action: 'Extract Shopify store products and lead intel',
	},
	{
		name: 'SEC EDGAR Filings, Form 4 & XBRL',
		value: 'clearstream~sec-edgar-filings-rag-api',
		description: 'Pull 10-K/10-Q filings, Form 4 XML insider trades, XBRL ratios, and red flags ($2.25 per 1,000)',
		action: 'Extract SEC EDGAR filings, Form 4 and XBRL ratios',
	},
	{
		name: 'ATS Tech Jobs Aggregator',
		value: 'clearstream~ats-tech-jobs-boards-api',
		description: 'Aggregate Greenhouse, Lever, Ashby, Workable, SmartRecruiters, and Remotive jobs ($3.50 per 1,000)',
		action: 'Aggregate tech jobs across six ATS boards',
	},
	{
		name: 'Technical SEO & AI-Search Audit',
		value: 'clearstream~seo-technical-audit-ai-api',
		description: 'Audit 67+ technical SEO, schema, and AI search bot (GEO) readiness signals ($4.90 per 1,000)',
		action: 'Run technical SEO and AI-search GEO audit',
	},
	{
		name: 'YouTube Comments & Sentiment',
		value: 'clearstream~youtube-comments-replies-api',
		description: 'Extract nested comment threads with sentiment, questions, and spam tags ($1.49 per 1,000)',
		action: 'Extract YouTube comments and sentiment',
	},
	{
		name: 'Google Trends Real-Time & Breakouts',
		value: 'clearstream~google-trends-realtime-api',
		description: 'Fetch interest over time, regional maps, and breakout queries over pure HTTP ($4.50 per 1,000)',
		action: 'Fetch Google Trends and breakout queries',
	},
	{
		name: 'Website Contacts, Tech & Markdown',
		value: 'clearstream~website-contact-tech-markdown-api',
		description: 'Extract emails, phones, socials, 90+ tech tags, and clean Markdown ($2.50 per 1,000)',
		action: 'Extract website contacts, tech stack and Markdown',
	},
	{
		name: 'Google News & URL Decoder',
		value: 'clearstream~google-news-realtime-api',
		description: 'Pull date-sliced Google News with decoded publisher URLs and event tags ($2.50 per 1,000)',
		action: 'Fetch Google News and decode publisher URLs',
	},
	{
		name: 'LinkedIn Ad Library & EU Spend',
		value: 'clearstream~linkedin-ad-library-api',
		description: 'Extract B2B LinkedIn ads, EU impression bands, and UTM tracking links ($2.20 per 1,000)',
		action: 'Search LinkedIn Ad Library and EU spend bands',
	},
	{
		name: 'Reddit Posts, Comments & Intent',
		value: 'clearstream~reddit-posts-comments-search-api',
		description: 'Scrape Reddit threads with pain-point, buyer-intent, and viral outlier tags ($1.39 per 1,000)',
		action: 'Search Reddit posts, comments and buyer intent',
	},
	{
		name: 'YouTube Shorts & Viral Velocity',
		value: 'clearstream~youtube-shorts-viral-api',
		description: 'Track YouTube Shorts with views-per-hour velocity and sound attribution ($2.90 per 1,000)',
		action: 'Analyze YouTube Shorts and viral velocity',
	},
	{
		name: 'Amazon Products, Deals & Reviews',
		value: 'clearstream~amazon-reviews-products-api',
		description: 'Extract product pricing, Buy Box, and defect-alert reviews across 12 markets ($3.90 per 1,000)',
		action: 'Extract Amazon products, deals and reviews',
	},
	{
		name: 'Email Verifier MX, SPF & DMARC',
		value: 'clearstream~email-verifier-smtp-mx-api',
		description: 'Verify MX, SPF, DMARC, mail gateway, and B2B deliverability safely ($0.69 per 1,000)',
		action: 'Verify email deliverability, MX and DMARC',
	},
	{
		name: 'App Store & Google Play Reviews',
		value: 'clearstream~appstore-googleplay-reviews-api',
		description: 'Collect unified iOS and Android reviews with crash and churn alerts ($0.09 per 1,000)',
		action: 'Extract App Store and Google Play reviews',
	},
];

export class ClearstreamData implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Clearstream Data APIs',
		name: 'clearstreamData',
		icon: {
			light: 'file:clearstream.svg',
			dark: 'file:clearstream.dark.svg',
		},
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description:
			'Run any of the 20 Clearstream pure-HTTP (256 MB, cookie-free) Apify Data APIs synchronously',
		defaults: {
			name: 'Clearstream Data APIs',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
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
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: OPERATION_OPTIONS,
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
						url: '=/acts/{{$parameter["operation"]}}/run-sync-get-dataset-items?clean=true&timeout=120',
						body: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
					},
				},
			},
		],
	};
}
