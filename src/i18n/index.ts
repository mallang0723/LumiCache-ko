import english from "../locales/en.json";
import korean from "../locales/ko.json";

export type MessageKey = keyof typeof english;
export type MessageValues = Record<string, unknown>;
export type Catalog = Partial<Record<MessageKey, string>>;
export const DEFAULT_LOCALE = "en";
export const BUNDLED_CATALOGS: Readonly<Record<string, Catalog>> = { ko: korean };

/** Bundled catalogs only: no network, browser detection or mutable shared locale.
 * Replace only numbered parameters, leaving macro examples such as {{char}} intact.
 * Korean may omit English plural suffix arguments; all used arguments must exist. */
export function createTranslator(locale = DEFAULT_LOCALE, catalogs = BUNDLED_CATALOGS) {
  const language = locale.toLowerCase().split("-")[0];
  return (key: MessageKey, values: MessageValues = {}): string => {
    const message = catalogs[language]?.[key] || english[key];
    if (!message) throw new Error(`Missing message: ${key}`);
    return message.replace(/\{p\d+\}/g, parameter => {
      const name = parameter.slice(1, -1);
      if (!Object.hasOwn(values, name)) throw new Error(`Missing parameter ${name}: ${key}`);
      return String(values[name]);
    });
  };
}

// Like LumiBooks-ko: sources retain English for upstream tests; shipped bundles use Korean.
declare const LUMICACHE_LOCALE: string | undefined;
export const APP_LOCALE = typeof LUMICACHE_LOCALE === "string" ? LUMICACHE_LOCALE : DEFAULT_LOCALE;
export const t = createTranslator(APP_LOCALE);
