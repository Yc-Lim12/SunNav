import en from "./en.js";
import ms from "./ms.js";
import zh from "./zh.js";

export const I18N = { en, ms, zh };

// Returns a translator for `lang`: missing strings fall back to English, then
// to the key itself so a gap is visible rather than blank.
export function createTranslator(lang) {
  return (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}
