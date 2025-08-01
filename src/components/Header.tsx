import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Search, Globe, User } from 'lucide-react';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navigation = {
    products: {
      label: 'Products',
      items: [
        { name: 'SafeConnect', description: 'AI-powered family protection', href: '#safeconnect' },
        { name: 'Enterprise Security', description: 'Advanced threat protection', href: '#enterprise' },
        { name: 'Cloud Security', description: 'Secure cloud infrastructure', href: '#cloud' },
        { name: 'Network Security', description: 'Next-generation firewall', href: '#network' },
      ]
    },
    solutions: {
      label: 'Solutions',
      items: [
        { name: 'For Families', description: 'Protect your loved ones', href: '#families' },
        { name: 'For Seniors', description: 'Simplified security', href: '#seniors' },
        { name: 'For Organizations', description: 'Enterprise-grade protection', href: '#organizations' },
        { name: 'For Partners', description: 'Channel partner solutions', href: '#partners' },
      ]
    },
    resources: {
      label: 'Resources',
      items: [
        { name: 'Documentation', description: 'Technical guides and APIs', href: '#docs' },
        { name: 'Blog', description: 'Latest insights and updates', href: '#blog' },
        { name: 'Support', description: 'Help and troubleshooting', href: '#support' },
        { name: 'Community', description: 'Connect with users', href: '#community' },
      ]
    },
    company: {
      label: 'Company',
      items: [
        { name: 'About Us', description: 'Our mission and team', href: '#about' },
        { name: 'Careers', description: 'Join our team', href: '#careers' },
        { name: 'News', description: 'Press releases and updates', href: '#news' },
        { name: 'Contact', description: 'Get in touch', href: '#contact' },
      ]
    }
  };

  const handleDropdownToggle = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const closeAllDropdowns = () => {
    setActiveDropdown(null);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!(event.target as Element).closest('.dropdown-container')) {
        closeAllDropdowns();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <header className={`header-nav transition-all duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
      <div className="container-max">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-fenexa-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-xl font-bold text-palo-gray-900">Fenexa</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {Object.entries(navigation).map(([key, section]) => (
              <div key={key} className="dropdown-container relative">
                <button
                  className={`nav-link flex items-center space-x-1 ${
                    activeDropdown === key ? 'active' : ''
                  }`}
                  onClick={() => handleDropdownToggle(key)}
                >
                  <span>{section.label}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {activeDropdown === key && (
                  <div className="dropdown-menu">
                    <div className="grid grid-cols-2 gap-6 p-6 min-w-[600px]">
                      {section.items.map((item, index) => (
                        <a
                          key={index}
                          href={item.href}
                          className="group p-4 rounded-lg hover:bg-palo-gray-50 transition-colors duration-200"
                          onClick={closeAllDropdowns}
                        >
                          <h3 className="font-semibold text-palo-gray-900 group-hover:text-palo-blue-600 transition-colors duration-200">
                            {item.name}
                          </h3>
                          <p className="text-sm text-palo-gray-600 mt-1">
                            {item.description}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="btn-ghost flex items-center space-x-1">
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
            
            <button className="btn-ghost flex items-center space-x-1">
              <Globe className="w-4 h-4" />
              <span>EN</span>
            </button>
            
            <button className="btn-ghost flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>
            
            <button className="btn-primary">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-palo-gray-700 hover:text-palo-blue-600 hover:bg-palo-gray-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-palo-gray-200 py-4">
            <div className="space-y-4">
              {Object.entries(navigation).map(([key, section]) => (
                <div key={key}>
                  <button
                    className="w-full text-left py-2 font-medium text-palo-gray-900"
                    onClick={() => handleDropdownToggle(key)}
                  >
                    {section.label}
                  </button>
                  {activeDropdown === key && (
                    <div className="pl-4 mt-2 space-y-2">
                      {section.items.map((item, index) => (
                        <a
                          key={index}
                          href={item.href}
                          className="block py-2 text-sm text-palo-gray-600 hover:text-palo-blue-600"
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            closeAllDropdowns();
                          }}
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              <div className="pt-4 border-t border-palo-gray-200 space-y-2">
                <button className="w-full text-left py-2 text-sm text-palo-gray-600">
                  Search
                </button>
                <button className="w-full text-left py-2 text-sm text-palo-gray-600">
                  Sign In
                </button>
                <button className="btn-primary w-full">
                  Get Started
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