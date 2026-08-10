// ===== lib/session.ts — sessão mock via localStorage =====
// Reproduz o comportamento de app.jsx: usuário e pontuações são só
// mock local, sem backend. Nenhuma validação real acontece aqui.

"use client";

import { useCallback, useSyncExternalStore } from "react";

const USER_KEY = "av_user";
const SCORES_KEY = "av_scores";

export interface SessionUser {
  name: string;
}

export interface ScoreEntry {
  game: string;
  score: number;
  name: string;
  at: number;
}

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage indisponível (modo privado, quota etc.) — ignora, é só mock.
  }
  emitChange();
}

export function getUser(): SessionUser | null {
  return readJSON<SessionUser | null>(USER_KEY, null);
}

export function setUser(user: SessionUser | null) {
  if (user) writeJSON(USER_KEY, user);
  else {
    if (typeof window !== "undefined") window.localStorage.removeItem(USER_KEY);
    emitChange();
  }
}

export function getScores(): ScoreEntry[] {
  return readJSON<ScoreEntry[]>(SCORES_KEY, []);
}

export function saveScore(entry: Omit<ScoreEntry, "at">) {
  const all = getScores();
  all.push({ ...entry, at: Date.now() });
  writeJSON(SCORES_KEY, all);
}

// ----- pub/sub para useSyncExternalStore -----
// `storage` só dispara em outras abas; disparamos manualmente também para a
// própria aba refletir login/logout na hora.
const listeners = new Set<() => void>();
function emitChange() {
  listeners.forEach((l) => l());
}
function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

let cachedRaw: string | null = null;
let cachedUser: SessionUser | null = null;
function getUserSnapshot(): SessionUser | null {
  const raw = window.localStorage.getItem(USER_KEY);
  if (raw === cachedRaw) return cachedUser;
  cachedRaw = raw;
  try {
    cachedUser = raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    cachedUser = null;
  }
  return cachedUser;
}
function getUserServerSnapshot(): SessionUser | null {
  return null;
}

/**
 * Hook de sessão para Client Components: expõe o usuário logado (mock),
 * hidrata com segurança (server snapshot = null) e sincroniza entre abas.
 */
export function useSession() {
  const user = useSyncExternalStore(subscribe, getUserSnapshot, getUserServerSnapshot);

  const login = useCallback((newUser: SessionUser) => {
    setUser(newUser);
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  return { user, login, signOut };
}
