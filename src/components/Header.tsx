import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Shield } from 'lucide-react';

interface HeaderProps {
  language: 'en' | 'de';
  setLanguage: (lang: 'en' | 'de') => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    en: {
      about: 'About',
      product: 'SafeConnect',
      investors: 'Investors',
      contact: 'Contact',
      learnMore: 'Learn More'
    },
    de: {
      about: 'Über uns',
      product: 'SafeConnect',
      investors: 'Investoren',
      contact: 'Kontakt',
      learnMore: 'Mehr erfahren'
    }
  };

  const t = content[language];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">FENEXA</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t.about}
            </a>
            <a href="#product" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t.product}
            </a>
            <a href="#investors" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t.investors}
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t.contact}
            </a>
            
            {/* Language Switcher */}
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4 text-gray-500" />
              <button
                onClick={() => setLanguage(language === 'en' ? 'de' : 'en')}
                className="text-sm text-gray-700 hover:text-blue-600 transition-colors"
              >
                {language === 'en' ? 'DE' : 'EN'}
              </button>
            </div>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              {t.learnMore}
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
                {t.about}
              </a>
              <a href="#product" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
                {t.product}
              </a>
              <a href="#investors" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
                {t.investors}
              </a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
                {t.contact}
              </a>
              <div className="flex items-center px-3 py-2 space-x-2">
                <Globe className="h-4 w-4 text-gray-500" />
                <button
                  onClick={() => setLanguage(language === 'en' ? 'de' : 'en')}
                  className="text-sm text-gray-700 hover:text-blue-600"
                >
                  {language === 'en' ? 'Deutsch' : 'English'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;