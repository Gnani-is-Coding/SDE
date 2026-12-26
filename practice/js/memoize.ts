export function memoize<A extends unknown[], R>(
  fn: (...args: A) => R,
  keyFn?: (...args: A) => string,
): (...args: A) => R {
  const cache = new Map<string, R>()

  return (...args: A): R => {
    const key = keyFn ? keyFn(...args) : JSON.stringify(args)

    if (cache.has(key)) {
      return cache.get(key) as R
    }

    const result = fn(...args)
    // if (result) {
    cache.set(key, result)
    // }
    if (result instanceof Promise) {
      result.catch(() => cache.delete(key))
    }
    return result
  }
}
