import { use } from "react";
import { I18nContext } from "../context/I18nContext";

export function useI18nContext() {
  const context = use(I18nContext);

  if (!context) {
    throw new Error("useI18nContext must be used within an I18nProvider");
  }

  return context;
}