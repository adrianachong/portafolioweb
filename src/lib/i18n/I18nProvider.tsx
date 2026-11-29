"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { en } from "./en";
import { es } from "./es";
import {
  DEFAULT_LOCALE,
  LOCALES,
  type Dictionary,
  type Locale,
  type Localized,
} from "./types";

const STORAGE_KEY = "ac-locale";
const dictionaries: Record<Locale, Dictionary> = { es, en };

// Store mínimo sobre localStorage. El servidor y el primer render del cliente
// usan DEFAULT_LOCALE, así que no hay mismatch de hidratación.
const listeners = new Set<() => void>();
let memoryLocale: Locale | null = null;

function readLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return LOCALES.includes(stored as Locale) ? (stored as Locale) : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writeLocale(locale: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Almacenamiento bloqueado: el cambio solo dura en esta sesión de memoria.
    memoryLocale = locale;
  }
  listeners.forEach((l) => l());
}

const getSnapshot = () => memoryLocale ?? readLocale();
const getServerSnapshot = () => DEFAULT_LOCALE;

type I18nContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (locale: Locale) => void;
  /** Resuelve un campo `Localized` de los datos mock. */
  l: <T>(value: Localized<T>) => T;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => writeLocale(next), []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: dictionaries[locale],
      setLocale,
      l: (v) => v[locale],
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n debe usarse dentro de <I18nProvider>");
  return ctx;
}
