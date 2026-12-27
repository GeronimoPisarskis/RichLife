// src/context/LanguageContext.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Language, translations } from "../constants/translations";
import { ExtraTranslation, extraTranslations, mergeDeep } from "../constants/translations.extra";

const LANGUAGE_STORAGE_KEY = "@finance_app_language";

export const AVAILABLE_LANGUAGES: { code: Language; name: string; flag: string }[] = [
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
];

// Locale para fechas y números según el idioma elegido
const LOCALES: Record<Language, string> = {
  fr: "fr-FR",
  en: "en-US",
  es: "es-ES",
  de: "de-DE",
  ru: "ru-RU",
};

export type AppTranslations = typeof translations.fr & ExtraTranslation;

interface LanguageContextType {
  language: Language;
  locale: string;
  setLanguage: (lang: Language) => Promise<void>;
  t: AppTranslations;
  availableLanguages: typeof AVAILABLE_LANGUAGES;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const isSupported = (code: string | null | undefined): code is Language =>
  !!code && AVAILABLE_LANGUAGES.some((l) => l.code === code);

// Idioma del dispositivo (primer arranque). Si no está soportado → inglés.
const getDeviceLanguage = (): Language => {
  try {
    const code = Intl.DateTimeFormat().resolvedOptions().locale.slice(0, 2);
    return isSupported(code) ? code : "en";
  } catch {
    return "en";
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLangState] = useState<Language>(getDeviceLanguage());

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (isSupported(saved)) setLangState(saved);
      } catch (error) {
        console.error("Language load error:", error);
      }
    })();
  }, []);

  const setLanguage = async (lang: Language) => {
    setLangState(lang);
    try {
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch (error) {
      console.error("Language save error:", error);
    }
  };

  // Traducciones base + traducciones nuevas, fusionadas una sola vez por idioma
  const t = useMemo(
    () =>
      mergeDeep(
        translations[language] as unknown as typeof translations.fr,
        extraTranslations[language],
      ) as AppTranslations,
    [language],
  );

  return (
    <LanguageContext.Provider
      value={{ language, locale: LOCALES[language], setLanguage, t, availableLanguages: AVAILABLE_LANGUAGES }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
