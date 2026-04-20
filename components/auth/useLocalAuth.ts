"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  clearLocalSession,
  getLocalSessionSnapshot,
  getLocalSession,
  LOCAL_SESSION_EVENT,
  type LocalSession,
} from "@/lib/auth/local-session";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(LOCAL_SESSION_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(LOCAL_SESSION_EVENT, handler);
  };
}

export function useLocalAuth() {
  const ready = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false
  );

  const rawSession = useSyncExternalStore<string | null>(
    subscribe,
    getLocalSessionSnapshot,
    () => null
  );

  const session = useMemo<LocalSession | null>(() => {
    if (!rawSession) {
      return null;
    }

    return getLocalSession();
  }, [rawSession]);

  const logout = () => {
    clearLocalSession();
  };

  return { session, ready, logout };
}
