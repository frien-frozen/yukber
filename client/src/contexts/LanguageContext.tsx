import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useTranslation } from "react-i18next";

interface LanguageContextType {
  language: string;
  changeLanguage: (lang: string) => void;
  t: (key: string) => string;
  isChanging: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { i18n, t } = useTranslation();
  const [language, setLanguage] = useState<string>("uz");
  const [isChanging, setIsChanging] = useState(false);

  useEffect(() => {
    // Load saved language preference from localStorage
    const savedLanguage = localStorage.getItem("language") || "uz";
    changeLanguage(savedLanguage);
  }, []);

  const changeLanguage = (lang: string) => {
    if (lang === language) return;
    
    setIsChanging(true);
    
    // Add smooth transition effect
    document.body.style.transition = "opacity 0.15s ease";
    document.body.style.opacity = "0.95";
    
    setTimeout(() => {
      i18n.changeLanguage(lang);
      setLanguage(lang);
      localStorage.setItem("language", lang);
      
      // Restore opacity
      document.body.style.opacity = "1";
      setTimeout(() => {
        document.body.style.transition = "";
        setIsChanging(false);
      }, 150);
    }, 75);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t, isChanging }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
