import React from 'react';

interface HeroProps {
  language: 'en' | 'de';
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  const content = {
    en: {
      title: 'Welcome to Our Platform',
      subtitle: 'Discover innovative solutions that transform your business and drive success in the digital age.',
      getStarted: 'Get Started',
      learnMore: 'Learn More'
    },
    de: {
      title: 'Willkommen auf unserer Plattform',
      subtitle: 'Entdecken Sie innovative Lösungen, die Ihr Unternehmen transformieren und Erfolg im digitalen Zeitalter fördern.',
      getStarted: 'Loslegen',
      learnMore: 'Mehr erfahren'
    }
  };

  const t = content[language];

  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-6">
            {t.title}
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              {t.getStarted}
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              {t.learnMore}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;