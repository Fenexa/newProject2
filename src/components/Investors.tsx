import React from 'react';
import { TrendingUp, Users, Globe, Rocket, Mail, Phone } from 'lucide-react';

interface InvestorsProps {
  language: 'en' | 'de';
}

const Investors: React.FC<InvestorsProps> = ({ language }) => {
  const content = {
    en: {
      title: 'Partner With Us',
      subtitle: 'Join the cybersecurity revolution',
      description: 'Fenexa is at the forefront of the next generation of cybersecurity solutions. We\'re seeking strategic partners and investors who share our vision of making digital security accessible to everyone.',
      opportunities: [
        {
          icon: TrendingUp,
          title: 'Market Opportunity',
          description: 'The global cybersecurity market is projected to reach $345.4 billion by 2026, with consumer security being the fastest-growing segment.'
        },
        {
          icon: Users,
          title: 'Underserved Market',
          description: 'Millions of families and seniors lack adequate cybersecurity protection. We\'re building solutions specifically for this underserved demographic.'
        },
        {
          icon: Globe,
          title: 'Global Expansion',
          description: 'Starting in Germany and expanding across Europe, with plans for North American and Asian markets by 2026.'
        },
        {
          icon: Rocket,
          title: 'Proven Technology',
          description: 'Our AI-powered platform has demonstrated superior threat detection rates compared to traditional solutions in independent testing.'
        }
      ],
      cta: {
        title: 'Ready to Invest in the Future?',
        description: 'Contact our team to learn more about investment opportunities and strategic partnerships.',
        button: 'Contact Investment Team'
      }
    },
    de: {
      title: 'Werden Sie unser Partner',
      subtitle: 'Schließen Sie sich der Cybersicherheitsrevolution an',
      description: 'Fenexa steht an der Spitze der nächsten Generation von Cybersicherheitslösungen. Wir suchen strategische Partner und Investoren, die unsere Vision teilen, digitale Sicherheit für alle zugänglich zu machen.',
      opportunities: [
        {
          icon: TrendingUp,
          title: 'Marktchance',
          description: 'Der globale Cybersicherheitsmarkt soll bis 2026 345,4 Milliarden Dollar erreichen, wobei Verbrauchersicherheit das am schnellsten wachsende Segment ist.'
        },
        {
          icon: Users,
          title: 'Unterversorgter Markt',
          description: 'Millionen von Familien und Senioren fehlt angemessener Cybersicherheitsschutz. Wir entwickeln Lösungen speziell für diese unterversorgte Zielgruppe.'
        },
        {
          icon: Globe,
          title: 'Globale Expansion',
          description: 'Beginnend in Deutschland und Expansion in ganz Europa, mit Plänen für nordamerikanische und asiatische Märkte bis 2026.'
        },
        {
          icon: Rocket,
          title: 'Bewährte Technologie',
          description: 'Unsere KI-gestützte Plattform hat in unabhängigen Tests überlegene Bedrohungserkennungsraten im Vergleich zu herkömmlichen Lösungen gezeigt.'
        }
      ],
      cta: {
        title: 'Bereit, in die Zukunft zu investieren?',
        description: 'Kontaktieren Sie unser Team, um mehr über Investitionsmöglichkeiten und strategische Partnerschaften zu erfahren.',
        button: 'Investment-Team kontaktieren'
      }
    }
  };

  const t = content[language];

  return (
    <section id="investors" className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t.title}
          </h2>
          <p className="text-xl text-blue-200 mb-8">
            {t.subtitle}
          </p>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Opportunities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {t.opportunities.map((opportunity, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-500/20 rounded-full">
                  <opportunity.icon className="h-8 w-8 text-blue-300" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">
                    {opportunity.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {opportunity.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold mb-4">
            {t.cta.title}
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            {t.cta.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>{t.cta.button}</span>
            </button>
            
            <div className="flex items-center space-x-2 text-gray-300">
              <Phone className="h-5 w-5" />
              <span>+49 (0) 123 456 789</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Investors;