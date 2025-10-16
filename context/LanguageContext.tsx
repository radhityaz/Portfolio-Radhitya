'use client'
import { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import en from '@/translations/en.json';
import id from '@/translations/id.json';

// Define translation types
type TranslationKeys = typeof en;
type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`;
}[keyof ObjectType & (string | number)];

// Define the shape of the context value
interface LanguageContextProps {
  language: string;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

// Translations object
const translations: Record<string, TranslationKeys> = {
  en,
  id,
};

// Create the context with a default value
export const LanguageContext = createContext<LanguageContextProps>({
  language: 'en',
  toggleLanguage: () => { console.warn('toggleLanguage function called without a Provider'); },
  t: (key: string) => key,
});

// Define the props for the provider component
interface LanguageProviderProps {
  children: ReactNode;
}

// Helper function to get nested translation
const getNestedTranslation = (obj: any, path: string): string => {
  const keys = path.split('.');
  let result = obj;

  for (const key of keys) {
    if (result && typeof result === 'object' && key in result) {
      result = result[key];
    } else {
      return path; // Return the key if translation not found
    }
  }

  return typeof result === 'string' ? result : path;
};

// Create the provider component
export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState('en');

  // Translation function
  const t = (key: string): string => {
    const translation = translations[language];
    return getNestedTranslation(translation, key);
  };

  // Function to toggle the language
  const toggleLanguage = () => {
    setLanguage((prevLang) => {
      const newLang = prevLang === 'id' ? 'en' : 'id';
      try {
        localStorage.setItem('language', newLang);
      } catch (error) {
        console.error("Failed to access localStorage:", error);
      }
      return newLang;
    });
  };

  // Effect to load the saved language from localStorage when the component mounts
  useEffect(() => {
    let storedLang = 'en';
    try {
      const item = localStorage.getItem('language');
      if (item === 'id' || item === 'en') {
        storedLang = item;
      }
    } catch (error) {
      console.error("Failed to access localStorage:", error);
    }
    setLanguage(storedLang);
  }, []);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook for easy consumption of the context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
