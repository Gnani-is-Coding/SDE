export type Cancelable<A extends unknown[]> = ((...args: A) => void) & {
  cancel: () => void;
};

// Runs fn once, `wait` ms after the LAST call. Each new call restarts the wait.
export function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  wait: number,
): Cancelable<A> {
  throw new Error("Write debounce from memory");
}

// Runs fn on the FIRST call, then ignores calls until `wait` ms have passed.
export function throttle<A extends unknown[]>(
  fn: (...args: A) => void,
  wait: number,
): (...args: A) => void {
  throw new Error("Write throttle from memory");
}
