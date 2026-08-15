import type { Expense } from "./types";

const KEY = "exproject:expenses";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getExpenses(): Expense[] {
  return read<Expense[]>(KEY, []);
}

export function saveExpenses(expenses: Expense[]): void {
  write(KEY, expenses);
}
