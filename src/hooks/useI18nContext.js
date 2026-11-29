import { useContext } from "react";
import { I18nContext } from "../context/I18nContextData";

export function useI18nContext() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useI18nContext must be used within an I18nProvider");
  }

  return context;
}