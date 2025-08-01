import React from 'react';
import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

interface FooterProps {
  language: 'en' | 'de';
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const content = {
    en: {
      company: 'Company',
      about: 'About Us',
      careers: 'Careers',
      news: 'News',
      contact: 'Contact',
      product: 'Product',
      safeConnect: 'SafeConnect',
      features: 'Features',
      pricing: 'Pricing',
      support: 'Support',
      legal: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      impressum: 'Impressum',
      gdpr: 'GDPR Compliance',
      description: 'Fenexa is dedicated to securing the digital world with AI-powered cybersecurity solutions for families, seniors, and organizations.',
      rights: 'All rights reserved.',
      address: {
        street: 'Musterstraße 123',
        city: '10115 Berlin, Germany'
      }
    },
    de: {
      company: 'Unternehmen',
      about: 'Über uns',
      careers: 'Karriere',
      news: 'Neuigkeiten',
      contact: 'Kontakt',
      product: 'Produkt',
      safeConnect: 'SafeConnect',
      features: 'Funktionen',
      pricing: 'Preise',
      support: 'Support',
      legal: 'Rechtliches',
      privacy: 'Datenschutzerklärung',
      terms: 'Nutzungsbedingungen',
      impressum: 'Impressum',
      gdpr: 'DSGVO-Konformität',
      description: 'Fenexa widmet sich der Sicherung der digitalen Welt mit KI-gestützten Cybersicherheitslösungen für Familien, Senioren und Organisationen.',
      rights: 'Alle Rechte vorbehalten.',
      address: {
        street: 'Musterstraße 123',
        city: '10115 Berlin, Deutschland'
      }
    }
  };

  const t = content[language];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">FENEXA</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {t.description}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>{t.address.street}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-4"></span>
                <span>{t.address.city}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+49 (0) 123 456 789</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contact@fenexa.com</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.company}</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">{t.about}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">{t.careers}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">{t.news}</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">{t.contact}</a></li>
            </ul>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.product}</h3>
            <ul className="space-y-2">
              <li><a href="#product" className="text-gray-400 hover:text-white transition-colors">{t.safeConnect}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">{t.features}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">{t.pricing}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">{t.support}</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.legal}</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">{t.privacy}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">{t.terms}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">{t.impressum}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">{t.gdpr}</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Fenexa. {t.rights}
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;