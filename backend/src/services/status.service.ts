// Browsers waiting for a confirmation. Kept in memory, so this works with one
// backend server. Several servers would need a shared channel to notify each other.
const listeners = new Map<string, Set<() => void>>();

/** Calls onConfirmed when one of the hashes is confirmed. Returns a cleanup. */
export function listen(statusHashes: string[], onConfirmed: () => void) {
  for (const hash of statusHashes) {
    const waiting = listeners.get(hash) ?? new Set();
    listeners.set(hash, waiting.add(onConfirmed));
  }

  return () => {
    for (const hash of statusHashes) {
      const waiting = listeners.get(hash);
      waiting?.delete(onConfirmed);
      if (waiting?.size === 0) listeners.delete(hash);
    }
  };
}

export function notify(statusHash: string) {
  for (const onConfirmed of [...(listeners.get(statusHash) ?? [])]) {
    onConfirmed();
  }
}
