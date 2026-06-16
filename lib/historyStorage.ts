import type { GenerationHistoryRecord } from "@/types/history";

export const HISTORY_STORAGE_KEY = "joke_factory_generation_history";
const MAX_HISTORY_COUNT = 20;

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readGenerationHistory(): GenerationHistoryRecord[] {
  if (!isBrowser()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is GenerationHistoryRecord => {
      return Boolean(
        item &&
          typeof item.id === "string" &&
          typeof item.createdAt === "string" &&
          item.input &&
          typeof item.input.joke === "string" &&
          item.output,
      );
    });
  } catch {
    return [];
  }
}

export function writeGenerationHistory(records: GenerationHistoryRecord[]) {
  if (!isBrowser()) {
    return;
  }

  try {
    window.localStorage.setItem(
      HISTORY_STORAGE_KEY,
      JSON.stringify(records.slice(0, MAX_HISTORY_COUNT)),
    );
  } catch {
    // localStorage may be unavailable or full. Generation should still work.
  }
}

export function prependGenerationHistory(record: GenerationHistoryRecord) {
  const next = [record, ...readGenerationHistory().filter((item) => item.id !== record.id)].slice(
    0,
    MAX_HISTORY_COUNT,
  );
  writeGenerationHistory(next);
  return next;
}

export function deleteGenerationHistoryRecord(id: string) {
  const next = readGenerationHistory().filter((item) => item.id !== id);
  writeGenerationHistory(next);
  return next;
}

export function clearGenerationHistory() {
  if (!isBrowser()) {
    return;
  }

  try {
    window.localStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch {
    // Ignore storage failures so the UI never crashes.
  }
}
