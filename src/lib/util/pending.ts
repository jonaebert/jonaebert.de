/** Prüft, ob ein Wert ein (noch nicht aufgelöstes) Promise ist, z. B. gestreamte Load-Daten. */
export function isThenable<T = unknown>(value: unknown): value is PromiseLike<T> {
	return !!value && typeof (value as { then?: unknown }).then === 'function';
}
