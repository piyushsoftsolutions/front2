/**
 * i18n Configuration for SmartKhata
 * Multi-language support for tooltips, help text, and UI
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation files
import enTranslations from './locales/en.json';
import hiTranslations from './locales/hi.json';
import taTranslations from './locales/ta.json';

// Define available languages
export const availableLanguages = {
  en: { name: 'English', flag: '🇬🇧', nativeName: 'English' },
  hi: { name: 'Hindi', flag: '🇮🇳', nativeName: 'हिंदी' },
  ta: { name: 'Tamil', flag: '🇮🇳', nativeName: 'தமிழ்' },
  // Future languages:
  // te: { name: 'Telugu', flag: '🇮🇳', nativeName: 'తెలుగు' },
  // mr: { name: 'Marathi', flag: '🇮🇳', nativeName: 'मराठी' },
  // gu: { name: 'Gujarati', flag: '🇮🇳', nativeName: 'ગુજરાતી' },
} as const;

export type LanguageCode = keyof typeof availableLanguages;

// Initialize i18next
i18n
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Pass i18n instance to react-i18next
  .init({
    // Resources (translations)
    resources: {
      en: { translation: enTranslations },
      hi: { translation: hiTranslations },
      ta: { translation: taTranslations },
    },

    // Default language
    lng: 'en',
    fallbackLng: 'en',

    // Language detection options
    detection: {
      // Order of detection methods
      order: ['localStorage', 'navigator'],
      // Cache user language preference
      caches: ['localStorage'],
      lookupLocalStorage: 'smartkhata-language',
    },

    // Interpolation options
    interpolation: {
      escapeValue: false, // React already escapes values
    },

    // Debug mode (disable in production)
    debug: process.env.NODE_ENV === 'development',

    // Namespace (can add modules later)
    defaultNS: 'translation',

    // Return empty string for missing keys
    returnEmptyString: false,

    // Return key if translation missing
    returnNull: false,
  });

export default i18n;

/**
 * Helper function to change language
 */
export const changeLanguage = (languageCode: LanguageCode) => {
  i18n.changeLanguage(languageCode);
  localStorage.setItem('smartkhata-language', languageCode);
};

/**
 * Helper function to get current language
 */
export const getCurrentLanguage = (): LanguageCode => {
  return i18n.language as LanguageCode || 'en';
};

/**
 * Helper function to get language name
 */
export const getLanguageName = (code: LanguageCode): string => {
  return availableLanguages[code]?.nativeName || code;
};
