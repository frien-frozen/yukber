import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

export default function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();
  const [isChanging, setIsChanging] = useState(false);

  const handleLanguageChange = async (newLanguage: string) => {
    if (newLanguage === language) return;
    
    setIsChanging(true);
    
    // Add a small delay for smooth transition
    setTimeout(() => {
      changeLanguage(newLanguage);
      setIsChanging(false);
    }, 150);
  };

  return (
    <div className={`flex items-center space-x-1 bg-gray-light dark:bg-gray-700 rounded-full p-1 transition-all duration-300 ${isChanging ? 'scale-95 opacity-80' : 'scale-100 opacity-100'}`}>
      <button 
        onClick={() => handleLanguageChange("uz")}
        disabled={isChanging}
        className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 transform hover:scale-105 ${
          language === "uz" 
            ? "bg-primary-color text-white shadow-lg scale-105" 
            : "text-gray-dark dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
        } ${isChanging ? 'cursor-not-allowed' : 'cursor-pointer'}`}
      >
        UZ
      </button>
      <button 
        onClick={() => handleLanguageChange("ru")}
        disabled={isChanging}
        className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 transform hover:scale-105 ${
          language === "ru" 
            ? "bg-primary-color text-white shadow-lg scale-105" 
            : "text-gray-dark dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
        } ${isChanging ? 'cursor-not-allowed' : 'cursor-pointer'}`}
      >
        RU
      </button>
      <button 
        onClick={() => handleLanguageChange("en")}
        disabled={isChanging}
        className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 transform hover:scale-105 ${
          language === "en" 
            ? "bg-primary-color text-white shadow-lg scale-105" 
            : "text-gray-dark dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
        } ${isChanging ? 'cursor-not-allowed' : 'cursor-pointer'}`}
      >
        EN
      </button>
    </div>
  );
}
