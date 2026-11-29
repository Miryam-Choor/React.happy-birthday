import { useEffect, useState } from "react";
import { useI18nContext } from "../hooks/useI18nContext";
import { getLocaleByLanguage, translateText } from "../utils/translate";

export function BirthDate({ birthDate }) {
  const { language } = useI18nContext();

  const currentYear = new Date().getFullYear();
  const birthYear = birthDate.getFullYear();
  const age = currentYear - birthYear;
  const formattedDate = birthDate.toLocaleDateString(getLocaleByLanguage(language));

  const originalMessage = `מזל טוב! אתה בן ${age}. תאריך הלידה שלך הוא: ${formattedDate}`;
  const [translatedMessage, setTranslatedMessage] = useState(originalMessage);

  useEffect(() => {
    let isCancelled = false;

    async function updateMessage() {
      if (language === "hebrew") {
        setTranslatedMessage(originalMessage);
        return;
      }

      try {
        const result = await translateText(originalMessage, language, "hebrew");
        if (!isCancelled) {
          setTranslatedMessage(result);
        }
      } catch {
        if (!isCancelled) {
          setTranslatedMessage(originalMessage);
        }
      }
    }

    updateMessage();

    return () => {
      isCancelled = true;
    };
  }, [language, originalMessage]);

  return <p>{translatedMessage}</p>;
}