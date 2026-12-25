import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { translations } from "../data/translations";

const LanguageContext = createContext(null);

// Looks up 'a.b.c' inside a translations object.
const lookup = (obj, path) =>
  path.split(".").reduce((acc, k) => (acc == null ? undefined : acc[k]), obj);

export function LanguageProvider({ children }) {
  const [stored, setStored] = useLocalStorage("sh_lang", "en");
  const lang = stored === "fa" ? "fa" : "en"; // ignore corrupted values
  const isRTL = lang === "fa";

  // Keep <html lang> and <html dir> in sync with the chosen language.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
  }, [lang, isRTL]);

  // t('key', { vars }) also accepts { key, vars } objects (used for validation errors).
  const t = useCallback(
    (key, vars) => {
      if (!key) return "";
      if (typeof key === "object") return t(key.key, key.vars);
      let value = lookup(translations[lang], key);
      if (value === undefined) value = lookup(translations.en, key);
      if (value === undefined) return key;
      if (typeof value === "string" && vars) {
        return value.replace(/\{(\w+)\}/g, (_, k) =>
          vars[k] !== undefined ? vars[k] : `{${k}}`,
        );
      }
      return value;
    },
    [lang],
  );

  const locale = isRTL ? "fa-IR-u-ca-gregory" : "en-US";
  const formatNumber = useCallback(
    (n, opts) =>
      n === null || n === undefined || Number.isNaN(n)
        ? "—"
        : Number(n).toLocaleString(locale, opts),
    [locale],
  );
  const formatDate = useCallback(
    (iso, opts = { year: "numeric", month: "short", day: "numeric" }) => {
      const d = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
      return Number.isNaN(d.getTime())
        ? ""
        : d.toLocaleDateString(locale, opts);
    },
    [locale],
  );

  const value = useMemo(
    () => ({
      lang,
      isRTL,
      setLang: setStored,
      toggleLang: () => setStored(lang === "en" ? "fa" : "en"),
      t,
      formatNumber,
      formatDate,
    }),
    [lang, isRTL, setStored, t, formatNumber, formatDate],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
