export const SESSION_STORAGE_KEY = "bersih-studio-session";

const listeners = new Set();
let storageListenerAttached = false;

function normalizeSession(value) {
  if (!value || typeof value !== "object") return null;
  const accessToken = typeof value.accessToken === "string" ? value.accessToken : "";
  if (!accessToken) return null;

  return {
    user: value.user && typeof value.user === "object" ? value.user : null,
    accessToken,
    refreshToken: typeof value.refreshToken === "string" ? value.refreshToken : "",
    expiresAt: Number.isFinite(value.expiresAt) ? value.expiresAt : null,
  };
}

function readStoredSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    return normalizeSession(JSON.parse(raw));
  } catch (error) {
    console.warn("Could not read the stored session.", error);
    return null;
  }
}

let currentSession = readStoredSession();

function emit() {
  listeners.forEach((listener) => listener());
}

function handleStorage(event) {
  if (event.key !== SESSION_STORAGE_KEY && event.key !== null) return;
  if (event.key === null) {
    currentSession = readStoredSession();
  } else if (!event.newValue) {
    currentSession = null;
  } else {
    try {
      currentSession = normalizeSession(JSON.parse(event.newValue));
    } catch {
      currentSession = null;
    }
  }
  emit();
}

export function subscribeSession(listener) {
  if (!storageListenerAttached && typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
    storageListenerAttached = true;
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSession() {
  return currentSession;
}

export function setSession(value) {
  const normalized = normalizeSession(value);
  if (!normalized) {
    clearSession();
    return null;
  }

  currentSession = normalized;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(normalized));
    } catch (error) {
      console.warn("Could not save the session.", error);
    }
  }
  emit();
  return normalized;
}

export function clearSession() {
  if (currentSession !== null) {
    currentSession = null;
  }
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (error) {
      console.warn("Could not clear the session.", error);
    }
  }
  emit();
}
