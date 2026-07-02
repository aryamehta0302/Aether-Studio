import { HttpError } from '@/core/errors/app-error';

import { requestInterceptors, responseInterceptors } from './interceptors';

export type HttpClientOptions = {
	baseUrl?: string;
	headers?: HeadersInit;
};

export class HttpClient {
	constructor(private readonly options: HttpClientOptions = {}) {}

	async request(input: string, init: RequestInit = {}) {
		let request = new Request(`${this.options.baseUrl ?? ''}${input}`, {
			...init,
			headers: new Headers({
				'Content-Type': 'application/json',
				...this.options.headers,
				...init.headers
			})
		});

		for (const interceptor of requestInterceptors) {
			request = await interceptor(request);
		}

		const response = await fetch(request);
		let interceptedResponse = response;

		for (const interceptor of responseInterceptors) {
			interceptedResponse = await interceptor(interceptedResponse);
		}

		if (!interceptedResponse.ok) {
			throw new HttpError(interceptedResponse.status, interceptedResponse.statusText, await interceptedResponse.text());
		}

		return interceptedResponse;
	}

	get(input: string, init?: RequestInit) {
		return this.request(input, { ...init, method: 'GET' });
	}

	post(input: string, body?: unknown, init?: RequestInit) {
		return this.request(input, { ...init, method: 'POST', body: body === undefined ? undefined : JSON.stringify(body) });
	}
}

export const httpClient = new HttpClient();
