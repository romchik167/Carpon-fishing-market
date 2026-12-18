import en from "./locales/en.json";
import uk from "./locales/uk.json";
import ru from "./locales/ru.json";

import i18next from "i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import { SUPPORTED_LANG_CODES } from "./languages";

i18next
  .use(I18nextBrowserLanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      uk: { translation: uk },
      ru: { translation: ru },
    },
    fallbackLng: "uk",
    supportedLngs: SUPPORTED_LANG_CODES,
    nonExplicitSupportedLngs: true,
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "carpon_market_lang",
    },
    interpolation: { escapeValue: false },
  });

document.documentElement.lang = i18next.resolvedLanguage ?? "uk";
i18next.on("languageChanged", (lng) => {
  document.documentElement.lang = i18next.resolvedLanguage ?? lng;
});

export default i18next;
