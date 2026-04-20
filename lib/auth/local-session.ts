export type LocalSessionRole = "buyer" | "realtor" | "admin";
export type LocalAccessLevel = "local" | "expanded";

export type LocalSession = {
  email: string;
  firstName: string;
  lastName?: string;
  role: LocalSessionRole;
  avatarUrl?: string;
  identityVerified?: boolean;
  accessLevel?: LocalAccessLevel;
  onboardingCompleted?: boolean;
};

export const LOCAL_SESSION_KEY = "meridian_local_session";
export const LOCAL_SESSION_EVENT = "meridian-local-session";

function parseLocalSession(raw: string | null): LocalSession | null {
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as LocalSession;
  } catch {
    return null;
  }
}

export function getLocalSessionSnapshot() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(LOCAL_SESSION_KEY);
}

export function getLocalSession(): LocalSession | null {
  const raw = getLocalSessionSnapshot();
  const session = parseLocalSession(raw);

  if (!session && typeof window !== "undefined" && raw) {
    window.localStorage.removeItem(LOCAL_SESSION_KEY);
  }

  return session;
}

export function setLocalSession(session: LocalSession) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event(LOCAL_SESSION_EVENT));
}

export function updateLocalSession(updater: (current: LocalSession | null) => LocalSession | null) {
  if (typeof window === "undefined") {
    return;
  }

  const nextSession = updater(getLocalSession());

  if (!nextSession) {
    clearLocalSession();
    return;
  }

  window.localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(nextSession));
  window.dispatchEvent(new Event(LOCAL_SESSION_EVENT));
}

export function clearLocalSession() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(LOCAL_SESSION_KEY);
  window.dispatchEvent(new Event(LOCAL_SESSION_EVENT));
}
