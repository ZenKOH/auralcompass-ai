import type { AppState, SessionRecord } from "./types";

const STORAGE_KEY = "auralcompass:v1";

export const EMPTY_STATE: AppState = {
  schemaVersion: 1,
  onboarded: false,
  sessions: [],
};

export function loadState(): AppState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as AppState;
    if (parsed.schemaVersion !== 1 || !Array.isArray(parsed.sessions)) {
      return EMPTY_STATE;
    }
    return parsed;
  } catch {
    return EMPTY_STATE;
  }
}

export function saveState(state: AppState): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function appendSession(
  state: AppState,
  session: SessionRecord,
): AppState {
  return { ...state, sessions: [...state.sessions, session] };
}

export function exportState(state: AppState): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      product: "AuralCompass AI",
      ...state,
    },
    null,
    2,
  );
}
