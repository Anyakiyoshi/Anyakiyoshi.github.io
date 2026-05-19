import { zh } from "./zh";
import { en } from "./en";

type DeepRecord = Record<string, unknown>;

const dictionaries: Record<string, DeepRecord> = { zh, en };

export function useTranslations(lang: "zh" | "en") {
  return function t(key: string): unknown {
    const keys = key.split(".");
    let result: unknown = dictionaries[lang];
    for (const k of keys) {
      if (result && typeof result === "object" && k in result) {
        result = (result as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }
    return result;
  };
}

export function switchLang(currentLang: "zh" | "en", currentPath: string): string {
  const targetLang = currentLang === "zh" ? "en" : "zh";
  let path = currentPath;
  if (currentLang === "zh" && path.startsWith("/zh")) {
    path = path.slice(3) || "/";
  }
  if (currentLang === "en" && path.startsWith("/en")) {
    path = path.slice(3) || "/";
  }
  return `/${targetLang}${path}`;
}

export function getLangFromUrl(url: URL): "zh" | "en" {
  return url.pathname.startsWith("/en") ? "en" : "zh";
}
