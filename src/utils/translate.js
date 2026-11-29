const LANGUAGE_CONFIG = {
  hebrew: { apiCode: "he", locale: "he-IL" },
  english: { apiCode: "en", locale: "en-US" },
  french: { apiCode: "fr", locale: "fr-FR" },
};

export function getLocaleByLanguage(language) {
  return LANGUAGE_CONFIG[language]?.locale ?? "he-IL";
}

export async function translateText(text, targetLanguage, sourceLanguage = "hebrew") {
  if (!text || targetLanguage === sourceLanguage) {
    return text;
  }

  const source = LANGUAGE_CONFIG[sourceLanguage]?.apiCode ?? "he";
  const target = LANGUAGE_CONFIG[targetLanguage]?.apiCode ?? "en";

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Translation request failed");
  }

  const data = await response.json();
  return data?.responseData?.translatedText ?? text;
}