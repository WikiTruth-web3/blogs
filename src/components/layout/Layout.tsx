import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import { introInSocial } from '@/content/social';

import { navLinks_self, navLinks_blank } from '@/content/links';

const InnerLayout: React.FC = () => {
  const { language, changeLanguage } = useLanguage();

  const mappedNavLinksSelf = navLinks_self.map(link => ({...link, name: link.name[language]}));
  const mappedNavLinksBlank = navLinks_blank.map(link => ({...link, name: link.name[language]}));

  return (
    <div className="flex flex-col w-full mx-auto">
      <Header 
        navLinksSelf={mappedNavLinksSelf}
        navLinksBlank={mappedNavLinksBlank}
        currentLang={language}
        onChangeLang={changeLanguage}
      />
      <main>
        <Outlet />
      </main>
      <Footer shareDescription={introInSocial.description[language]} />
    </div>
  );
};

const Layout: React.FC = () => {
  return (
    <LanguageProvider>
      <InnerLayout />
    </LanguageProvider>
  );
};

export default Layout;
