export async function withRetry<T>(fn: () => Promise<T>, attempts = 3): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const jitter = Math.random() * 100;
      await new Promise((r) => setTimeout(r, 200 * 2 ** i + jitter));
    }
  }
  throw lastError;
}
