import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

export class ClearstreamApifyApi implements ICredentialType {
	name = 'clearstreamApifyApi';

	displayName = 'Clearstream Apify API';

	icon: Icon = {
		light: 'file:clearstream.svg',
		dark: 'file:clearstream.dark.svg',
	};

	documentationUrl = 'https://apify.com/clearstream';

	properties: INodeProperties[] = [
		{
			displayName: 'Apify API Token',
			name: 'apiToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Get a free Apify API token ($5/mo credit, no credit card) from console.apify.com/settings/integrations',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.apify.com/v2',
			url: '/users/me',
		},
	};
}
