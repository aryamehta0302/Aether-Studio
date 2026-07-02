export type TelemetryEvent = {
	name: string;
	properties?: Record<string, unknown>;
};

export function trackEvent(event: TelemetryEvent) {
	if (process.env.NODE_ENV !== 'production') {
		console.info('[telemetry]', event);
	}
}

export function trackError(error: Error, properties?: Record<string, unknown>) {
	trackEvent({ name: 'error', properties: { message: error.message, stack: error.stack, ...properties } });
}
