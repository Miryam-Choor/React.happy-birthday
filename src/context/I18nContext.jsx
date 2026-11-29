import { createContext, useState } from "react";

const SUPPORTED_LANGUAGES = ["hebrew", "english", "french"];

export const I18nContext = createContext({
  language: "hebrew",
  setLanguage: () => {},
  languages: SUPPORTED_LANGUAGES,
});

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState("hebrew");

  const handleSetLanguage = (nextLanguage) => {
    if (SUPPORTED_LANGUAGES.includes(nextLanguage)) {
      setLanguage(nextLanguage);
    }
  };

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        languages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}