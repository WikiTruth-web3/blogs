import React from 'react';
import { Brand } from '@/components/base/brand';
import { Button } from '@/components/base/button';
import NavLinks from '@/components/base/navLinks';
import { routerLinks } from '@/content/links';
import { useScreen } from '@/hooks/screen';

interface HeaderProps {
  navLinksSelf: { name: string; href: string; target?: string }[];
  navLinksBlank: { name: string; href: string; target?: string }[];
  currentLang: string;
  onChangeLang: (lang: string) => void;
}

export function Header({ navLinksSelf, navLinksBlank, currentLang, onChangeLang }: HeaderProps) {
  const { isDesktop } = useScreen();

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] bg-background/80 backdrop-blur-xl border-b border-white/10">
      <nav className="flex justify-between items-center w-full px-2 md:px-6 py-2 max-w-full gap-4">
        <Brand />
        <div className='flex-1 flex w-full items-center justify-center space-x-3 md:space-x-6'>
            <NavLinks 
              links={navLinksSelf} 
              className="text-sm" 
            />
            <div className="border-l border-white/10"></div>

            <NavLinks 
              links={navLinksBlank} 
              className="text-sm" 
            />
        </div>

        <div className="flex items-center space-x-2">
          <select 
            value={currentLang}
            onChange={(e) => onChangeLang(e.target.value)}
            className="text-sm font-medium hover:text-primary focus:outline-none transition-colors mr-2 px-2 py-1 rounded-md bg-white/5 border border-white/10 text-white cursor-pointer appearance-none"
          >
            <option value="en" className="bg-black text-white">EN</option>
            <option value="zh" className="bg-black text-white">中文</option>
          </select>
          
          {isDesktop ? (<Button
            onClick={() => window.open(routerLinks.app, '_blank')}
          >
            Launch App
          </Button>) : (<Button
            onClick={() => window.open(routerLinks.app, '_blank')}
          >
            App
          </Button>)
          }
        </div>
      </nav>
    </header>
  );
}
