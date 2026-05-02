import React, { createContext, useContext, ReactNode } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

export type Language = 'en' | 'zh';

interface LanguageContextType {
  language: Language;
  changeLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  changeLanguage: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { lang } = useParams<{ lang?: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const language: Language = lang === 'zh' ? 'zh' : 'en';

  const changeLanguage = (targetLang: Language) => {
    if (language === targetLang) return;
    
    // Replace the language part in the URL
    const pathParts = location.pathname.split('/').filter(Boolean);
    
    if (targetLang === 'zh') {
      // Adding 'zh' to the path if it's not already there
      if (pathParts[0] !== 'zh') {
        navigate(`/zh/${pathParts.join('/')}${location.search}${location.hash}`);
      }
    } else if (targetLang === 'en') {
      // Removing 'zh' from the path
      if (pathParts[0] === 'zh') {
        pathParts.shift();
      }
      navigate(`/${pathParts.join('/')}${location.search}${location.hash}`);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
