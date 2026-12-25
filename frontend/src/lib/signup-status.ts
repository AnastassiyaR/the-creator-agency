// Remembers this browser's signups and listens for their confirmation.
import { useSyncExternalStore } from "react";

type Status = {
  confirmed: boolean;
  pending: { id: string; expiresAt: number }[];
};

const KEY = "signup-status";
const DAY = 24 * 60 * 60 * 1000; // same as the email link
const listeners = new Set<() => void>();

let memory: Status = { confirmed: false, pending: [] };
let source: EventSource | null = null;
let retry: number | undefined;

function read(): Status {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) memory = JSON.parse(saved);
  } catch {
    // Storage is blocked: keep the status for this visit only.
  }
  const pending = memory.pending.filter((p) => p.expiresAt > Date.now());
  return { ...memory, pending };
}

function write(status: Status) {
  memory = status;
  try {
    localStorage.setItem(KEY, JSON.stringify(status));
  } catch {}
  listeners.forEach((listener) => listener());
}

function disconnect() {
  window.clearTimeout(retry);
  source?.close();
  source = null;
}

// One connection per tab, and only while the tab is visible.
function connect() {
  disconnect();
  const { confirmed, pending } = read();
  if (confirmed || pending.length === 0 || document.hidden) return;

  const ids = pending.map((p) => p.id).join(",");
  source = new EventSource(`/api/events?ids=${ids}`);
  source.addEventListener("confirmed", () => {
    disconnect();
    write({ confirmed: true, pending: [] });
  });
  source.onerror = () => {
    // The browser retries dropped connections, but not error responses.
    if (source?.readyState === EventSource.CLOSED) {
      retry = window.setTimeout(connect, 10000);
    }
  };
}

function onStorage(event: StorageEvent) {
  if (event.key !== KEY) return;
  connect();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    document.addEventListener("visibilitychange", connect);
    window.addEventListener("storage", onStorage);
    connect();
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size > 0) return;
    document.removeEventListener("visibilitychange", connect);
    window.removeEventListener("storage", onStorage);
    disconnect();
  };
}

export function watchSignup(id: string) {
  const { pending } = read();
  // Keep earlier IDs: a repeat signup can return one that never matches.
  write({
    confirmed: false,
    pending: [...pending, { id, expiresAt: Date.now() + DAY }].slice(-5),
  });
  connect();
}

export function useConfirmed() {
  return useSyncExternalStore(
    subscribe,
    () => read().confirmed,
    () => false,
  );
}
