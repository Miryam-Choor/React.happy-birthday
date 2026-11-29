import { useEffect, useState } from "react";
import { useI18nContext } from "../hooks/useI18nContext";
import { translateText } from "../utils/translate";

export function GreetingCard({ greeting }) {
  const { language } = useI18nContext();
  const [translatedGreeting, setTranslatedGreeting] = useState(greeting);

  useEffect(() => {
    let isCancelled = false;

    async function updateGreeting() {
      if (language === "hebrew") {
        setTranslatedGreeting(greeting);
        return;
      }

      try {
        const result = await translateText(greeting, language, "hebrew");
        if (!isCancelled) {
          setTranslatedGreeting(result);
        }
      } catch {
        if (!isCancelled) {
          setTranslatedGreeting(greeting);
        }
      }
    }

    updateGreeting();

    return () => {
      isCancelled = true;
    };
  }, [language, greeting]);

  return <div>{translatedGreeting}</div>;
}