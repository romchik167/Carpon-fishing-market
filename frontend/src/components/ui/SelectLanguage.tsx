import { useTranslation } from "react-i18next";
import { AVAILABLE_LANGUAGES } from "../../i18n/languages";

export function SelectLanguage() {
  const { t, i18n } = useTranslation();
  const activeLangCode = i18n.resolvedLanguage ?? "uk";

  return (
    <select
      className="form-select form-select-sm w-auto"
      aria-label={t("nav.languageLabel")}
      value={activeLangCode}
      onChange={(event) => i18n.changeLanguage(event.target.value)}
    >
      {AVAILABLE_LANGUAGES.map((lang) => {
        return (
          <option value={lang.code} key={lang.code}>
            {lang.label}
          </option>
        );
      })}
    </select>
  );
}
