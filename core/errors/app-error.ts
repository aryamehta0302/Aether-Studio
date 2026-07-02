export class AppError extends Error {
	constructor(
		public readonly code: string,
		message: string,
		public readonly status: number = 500,
		public readonly details?: unknown
	) {
		super(message);
		this.name = 'AppError';
	}
}

export class HttpError extends AppError {
	constructor(status: number, message: string, details?: unknown) {
		super('HTTP_ERROR', message, status, details);
	}
}
