import React from 'react';
import { Youtube, Globe } from 'lucide-react';
import { Logo } from './Logo';
import { motion } from 'motion/react';
import { Button } from './Button';

interface NavbarProps {
  lang: 'en' | 'ta';
  setLang: (lang: 'en' | 'ta') => void;
  t: any;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, t }) => {
  return (
    <nav className="fixed w-full z-50 px-4 sm:px-6 lg:px-8 top-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white border-4 border-ink shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] flex justify-between items-center h-20 px-6 sm:px-10">
          
          {/* Logo Section */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3 group cursor-pointer"
          >
            <Logo className="w-auto h-8 text-ink group-hover:text-brand transition-colors duration-300" />
            <div className="hidden sm:block border-l-2 border-ink h-6 mx-4" />
            <span className="hidden sm:block font-black uppercase tracking-tighter text-sm italic">
              {t.nav.brand}
            </span>
          </motion.div>

          {/* Actions */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <Button
              variant="outline"
              size="md"
              onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
            >
              <Globe className="w-5 h-5 mr-3 text-brand" />
              <span className="font-bold">{lang === 'en' ? 'தமிழ்' : 'English'}</span>
            </Button>
            
            <Button
              href="https://www.youtube.com/@financekaaran"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
            >
              <Youtube className="w-5 h-5 text-white mr-3" />
              <span className="hidden sm:block">{t.nav.subscribe}</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
