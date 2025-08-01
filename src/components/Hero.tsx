import React from 'react';

interface HeroProps {
  language: 'en' | 'de';
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  const content = {
    en: {
      title: 'Protect Your Family from Phone & SMS Fraud',
      subtitle: 'SafeConnect by Fenexa uses AI to detect and block scams, phishing, and suspicious contacts in real-time—before they can cause harm.',
      getStarted: 'Start Free Trial',
      learnMore: 'See How It Works',
      trustBadge: 'GDPR Compliant • 99.9% Detection Rate • Family Dashboard'
    },
    de: {
      title: 'Schützen Sie Ihre Familie vor Telefon- & SMS-Betrug',
      subtitle: 'SafeConnect von Fenexa nutzt KI, um Betrug, Phishing und verdächtige Kontakte in Echtzeit zu erkennen und zu blockieren—bevor sie Schaden anrichten können.',
      getStarted: 'Kostenlos testen',
      learnMore: 'So funktioniert es',
      trustBadge: 'DSGVO-konform • 99,9% Erkennungsrate • Familien-Dashboard'
    }
  };

  const t = content[language];

  return (
    <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-20" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center">
          {/* Trust Badge */}
          <div className="mb-8">
            <p className="text-blue-200 text-sm font-medium tracking-wide">
              {t.trustBadge}
            </p>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed text-blue-100">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              {t.getStarted}
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              {t.learnMore}
            </button>
          </div>
          
          {/* Social Proof */}
          <div className="flex justify-center items-center space-x-8 text-blue-200 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Live Demo Available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>5-Minute Setup</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>24/7 Protection</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;