export type HttpRequestInterceptor = (request: Request) => Request | Promise<Request>;
export type HttpResponseInterceptor = (response: Response) => Response | Promise<Response>;

export const requestInterceptors: HttpRequestInterceptor[] = [];
export const responseInterceptors: HttpResponseInterceptor[] = [];

export function registerRequestInterceptor(interceptor: HttpRequestInterceptor) {
	requestInterceptors.push(interceptor);
}

export function registerResponseInterceptor(interceptor: HttpResponseInterceptor) {
	responseInterceptors.push(interceptor);
}
