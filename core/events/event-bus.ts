type EventHandler<TPayload> = (payload: TPayload) => void | Promise<void>;

export class EventBus<TEvents extends Record<string, unknown>> {
	private readonly handlers = new Map<keyof TEvents, Set<EventHandler<unknown>>>();

	subscribe<TEvent extends keyof TEvents>(event: TEvent, handler: EventHandler<TEvents[TEvent]>) {
		const handlers = this.handlers.get(event) ?? new Set<EventHandler<unknown>>();
		handlers.add(handler as EventHandler<unknown>);
		this.handlers.set(event, handlers);

		return () => {
			handlers.delete(handler as EventHandler<unknown>);
		};
	}

	async publish<TEvent extends keyof TEvents>(event: TEvent, payload: TEvents[TEvent]) {
		const handlers = this.handlers.get(event);
		if (!handlers) return;

		for (const handler of handlers) {
			await handler(payload);
		}
	}
}
