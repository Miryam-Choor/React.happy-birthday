import { useState } from "react";
import { I18nContext } from "./I18nContextData";

const SUPPORTED_LANGUAGES = ["hebrew", "english", "french"];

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