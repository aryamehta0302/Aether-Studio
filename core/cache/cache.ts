export class TimedCache<TValue> {
	private readonly entries = new Map<string, { value: TValue; expiresAt: number }>();

	constructor(private readonly defaultTtlMs = 60_000) {}

	set(key: string, value: TValue, ttlMs = this.defaultTtlMs) {
		this.entries.set(key, { value, expiresAt: Date.now() + ttlMs });
	}

	get(key: string) {
		const entry = this.entries.get(key);
		if (!entry) return undefined;
		if (entry.expiresAt < Date.now()) {
			this.entries.delete(key);
			return undefined;
		}
		return entry.value;
	}

	delete(key: string) {
		this.entries.delete(key);
	}
}
