export type Cancelable<A extends unknown[]> = ((...args: A) => void) & {
  cancel: () => void;
};

// Runs fn once, `wait` ms after the LAST call. Each new call restarts the wait.
export function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  wait: number,
): Cancelable<A> {
  // throw new Error("Write debounce from memory");
  let timerId: ReturnType<typeof setTimeout> | null = null

  function a(...args: A) {
    if (timerId) {
      clearTimeout(timerId)
    }
    timerId = setTimeout(() => fn(...args), wait)
  }
  const cancel = () => timerId && clearTimeout(timerId)
  return Object.assign(a, { cancel })

  // return a
}

// Runs fn on the FIRST call, then ignores calls until `wait` ms have passed.
export function throttle<A extends unknown[]>(
  fn: (...args: A) => void,
  wait: number,
): (...args: A) => void {
  // throw new Error("Write throttle from memory");
  let timerId: ReturnType<typeof setTimeout> | null = null

  return function a(...args: A) {
    if (!timerId) {

      fn(...args)
      timerId = setTimeout(() => {
        timerId = null
      }, wait)
    }
  }
}
