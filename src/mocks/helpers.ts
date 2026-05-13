export async function withDelay<T>(value: T, delay = 450): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(value), delay);
  });
}
