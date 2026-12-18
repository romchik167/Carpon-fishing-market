export interface LanguageOptions {
  code: string;
  label: string;
}
export const AVAILABLE_LANGUAGES: LanguageOptions[] = [
  {
    code: "uk",
    label: "Українська",
  },
  {
    code: "ru",
    label: "Русский",
  },
  {
    code: "en",
    label: "English",
  },
];
export const SUPPORTED_LANG_CODES = AVAILABLE_LANGUAGES.map((lang) => lang.code);
