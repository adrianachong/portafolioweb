import type { es } from "./es";

export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

/** Convierte los literales de `es` en `string` para que `en` deba tener la misma forma. */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof es>;

/** Texto traducible usado en los datos mock (y en la futura BD). */
export type Localized<T = string> = Record<Locale, T>;
