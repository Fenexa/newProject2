import React from 'react';
import { Mail, Phone, MapPin, Globe, Twitter, Linkedin, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  const footerLinks = {
    products: {
      title: 'Products',
      links: [
        { name: 'SafeConnect', href: '#safeconnect' },
        { name: 'Enterprise Security', href: '#enterprise' },
        { name: 'Cloud Security', href: '#cloud' },
        { name: 'Network Security', href: '#network' },
      ]
    },
    solutions: {
      title: 'Solutions',
      links: [
        { name: 'For Families', href: '#families' },
        { name: 'For Seniors', href: '#seniors' },
        { name: 'For Organizations', href: '#organizations' },
        { name: 'For Partners', href: '#partners' },
      ]
    },
    resources: {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '#docs' },
        { name: 'Blog', href: '#blog' },
        { name: 'Support', href: '#support' },
        { name: 'Community', href: '#community' },
      ]
    },
    company: {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#about' },
        { name: 'Careers', href: '#careers' },
        { name: 'News', href: '#news' },
        { name: 'Contact', href: '#contact' },
      ]
    },
    legal: {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '#privacy' },
        { name: 'Terms of Service', href: '#terms' },
        { name: 'Impressum', href: '#impressum' },
        { name: 'Cookie Policy', href: '#cookies' },
      ]
    }
  };

  return (
    <footer className="bg-palo-gray-900 text-white">
      <div className="container-max py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-fenexa-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-xl font-bold">Fenexa</span>
            </div>
            
            <p className="text-palo-gray-300 mb-6 leading-relaxed">
              Protecting families from phone and SMS fraud through advanced AI technology. Trusted by 15,000+ families worldwide.
            </p>
            
            <div className="flex space-x-4">
              <a href="#" className="text-palo-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-palo-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-palo-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Footer Links */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h3 className="font-semibold text-white mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-palo-gray-300 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Contact Information */}
        <div className="border-t border-palo-gray-800 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-palo-blue-400" />
              <div>
                <p className="text-sm text-palo-gray-400">Email</p>
                <p className="text-white">hello@fenexa.io</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-palo-blue-400" />
              <div>
                <p className="text-sm text-palo-gray-400">Phone</p>
                <p className="text-white">+49 (0) 123 456 789</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-palo-blue-400" />
              <div>
                <p className="text-sm text-palo-gray-400">Address</p>
                <p className="text-white">Berlin, Germany</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="border-t border-palo-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <span className="text-palo-gray-400 text-sm">
                © 2024 Fenexa. All rights reserved.
              </span>
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-palo-gray-400" />
                <span className="text-palo-gray-400 text-sm">English</span>
              </div>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#privacy" className="text-palo-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-palo-gray-400 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#impressum" className="text-palo-gray-400 hover:text-white transition-colors">
                Impressum
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 