export type Listener = ((...args: unknown[]) => void) & { original?: Listener };

export class EventEmitter {
  private listeners = new Map<string, Listener[]>()

  on(event: string, listener: Listener): () => void {
    this.listeners.set(event, [...this.listeners.get(event) ?? [], listener])
    return () => this.off(event, listener)
  }

  off(event: string, listener: Listener): void {
    const updated = this.listeners.get(event)?.filter(lis => lis !== listener && lis.original !== listener)
    this.listeners.set(event, updated ?? [])
  }

  once(event: string, listener: Listener): () => void {
    const lisWithCleanup = (...args: unknown[]) => {
      listener(...args)
      this.off(event, lisWithCleanup)
    }

    lisWithCleanup.original = listener
    this.on(event, lisWithCleanup)
    return () => this.off(event, lisWithCleanup)
  }

  emit(event: string, ...args: unknown[]): void {
    this.listeners.get(event)?.map(lis => lis(...args))
  }
}
