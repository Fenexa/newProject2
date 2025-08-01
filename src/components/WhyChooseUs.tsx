import React from 'react';
import { Shield, Users, Globe, Award, Zap, Lock, Brain, TrendingUp, CheckCircle, Star } from 'lucide-react';

interface WhyChooseUsProps {
  language: 'en' | 'de';
}

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ language }) => {
  const content = {
    en: {
      title: 'Why Choose SafeConnect',
      subtitle: 'The most advanced family protection platform',
      description: 'SafeConnect combines cutting-edge AI technology with real-world expertise to deliver unmatched protection for your family.',
      advantages: [
        {
          icon: Brain,
          title: 'AI-Powered Intelligence',
          description: 'Our machine learning algorithms analyze thousands of fraud patterns in real-time, providing 99.9% detection accuracy.',
          highlight: '99.9% Detection Rate'
        },
        {
          icon: Users,
          title: 'Family-First Design',
          description: 'Built specifically for families and seniors, with intuitive interfaces and caregiver dashboards.',
          highlight: '15,000+ Protected Families'
        },
        {
          icon: Lock,
          title: 'Privacy by Design',
          description: 'GDPR-compliant with end-to-end encryption. Your data never leaves your control.',
          highlight: 'Zero Data Collection'
        },
        {
          icon: Zap,
          title: 'Real-Time Protection',
          description: 'Instant threat detection and blocking before scams can reach your family.',
          highlight: '5-Second Response Time'
        },
        {
          icon: Globe,
          title: 'Global Coverage',
          description: 'Multi-language support and localized threat detection for international families.',
          highlight: '50+ Countries Supported'
        },
        {
          icon: Award,
          title: 'Proven Track Record',
          description: 'Winner of the 2024 German Cybersecurity Innovation Award.',
          highlight: 'Industry Recognition'
        }
      ],
      comparison: {
        title: 'vs. Traditional Solutions',
        subtitle: 'Why SafeConnect outperforms the competition',
        metrics: [
          {
            feature: 'Detection Rate',
            safeconnect: '99.9%',
            traditional: '85%',
            winner: 'safeconnect'
          },
          {
            feature: 'Setup Time',
            safeconnect: '5 minutes',
            traditional: '30+ minutes',
            winner: 'safeconnect'
          },
          {
            feature: 'False Positives',
            safeconnect: '< 0.1%',
            traditional: '5-10%',
            winner: 'safeconnect'
          },
          {
            feature: 'Family Dashboard',
            safeconnect: 'Included',
            traditional: 'Not Available',
            winner: 'safeconnect'
          }
        ]
      },
      marketPosition: {
        title: 'Market Leadership',
        subtitle: 'Positioned for explosive growth',
        points: [
          'First-mover advantage in family cybersecurity',
          'Patent-pending AI detection technology',
          'Strategic partnerships with telecom providers',
          'Multi-billion dollar addressable market',
          'Experienced founding team with exit track record',
          'Strong unit economics and scalable model'
        ]
      }
    },
    de: {
      title: 'Warum SafeConnect wählen',
      subtitle: 'Die fortschrittlichste Familien-Schutzplattform',
      description: 'SafeConnect kombiniert modernste KI-Technologie mit realer Expertise, um unerreichten Schutz für Ihre Familie zu bieten.',
      advantages: [
        {
          icon: Brain,
          title: 'KI-gestützte Intelligenz',
          description: 'Unsere Machine-Learning-Algorithmen analysieren Tausende von Betrugsmustern in Echtzeit und bieten 99,9% Erkennungsgenauigkeit.',
          highlight: '99,9% Erkennungsrate'
        },
        {
          icon: Users,
          title: 'Familien-zuerst Design',
          description: 'Speziell für Familien und Senioren entwickelt, mit intuitiven Benutzeroberflächen und Betreuer-Dashboards.',
          highlight: '15.000+ geschützte Familien'
        },
        {
          icon: Lock,
          title: 'Privacy by Design',
          description: 'DSGVO-konform mit Ende-zu-Ende-Verschlüsselung. Ihre Daten verlassen nie Ihre Kontrolle.',
          highlight: 'Keine Datensammlung'
        },
        {
          icon: Zap,
          title: 'Echtzeit-Schutz',
          description: 'Sofortige Bedrohungserkennung und -blockierung, bevor Betrug Ihre Familie erreichen kann.',
          highlight: '5-Sekunden Reaktionszeit'
        },
        {
          icon: Globe,
          title: 'Globale Abdeckung',
          description: 'Mehrsprachige Unterstützung und lokalisierte Bedrohungserkennung für internationale Familien.',
          highlight: '50+ Länder unterstützt'
        },
        {
          icon: Award,
          title: 'Bewährte Erfolgsbilanz',
          description: 'Gewinner des Deutschen Cybersicherheits-Innovationspreises 2024.',
          highlight: 'Branchenanerkennung'
        }
      ],
      comparison: {
        title: 'vs. traditionelle Lösungen',
        subtitle: 'Warum SafeConnect die Konkurrenz übertrifft',
        metrics: [
          {
            feature: 'Erkennungsrate',
            safeconnect: '99,9%',
            traditional: '85%',
            winner: 'safeconnect'
          },
          {
            feature: 'Einrichtungszeit',
            safeconnect: '5 Minuten',
            traditional: '30+ Minuten',
            winner: 'safeconnect'
          },
          {
            feature: 'Falsch-Positive',
            safeconnect: '< 0,1%',
            traditional: '5-10%',
            winner: 'safeconnect'
          },
          {
            feature: 'Familien-Dashboard',
            safeconnect: 'Inklusive',
            traditional: 'Nicht verfügbar',
            winner: 'safeconnect'
          }
        ]
      },
      marketPosition: {
        title: 'Marktführerschaft',
        subtitle: 'Positioniert für explosives Wachstum',
        points: [
          'First-Mover-Vorteil in Familien-Cybersicherheit',
          'Patent-pending KI-Erkennungstechnologie',
          'Strategische Partnerschaften mit Telekom-Anbietern',
          'Multi-Milliarden-Dollar adressierbarer Markt',
          'Erfahrenes Gründungsteam mit Exit-Track-Record',
          'Starke Unit Economics und skalierbares Modell'
        ]
      }
    }
  };

  const t = content[language];

  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.title}
          </h2>
          <p className="text-xl text-blue-600 mb-8">
            {t.subtitle}
          </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {t.advantages.map((advantage, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl hover:bg-blue-50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <advantage.icon className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                {advantage.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed mb-4">
                {advantage.description}
              </p>
              <div className="text-center">
                <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {advantage.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Competitive Comparison */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
            {t.comparison.title}
          </h3>
          <p className="text-lg text-gray-600 text-center mb-12">
            {t.comparison.subtitle}
          </p>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="font-semibold text-gray-900">Feature</div>
              <div className="font-semibold text-blue-600 text-center">SafeConnect</div>
              <div className="font-semibold text-gray-600 text-center">Traditional</div>
              <div className="font-semibold text-gray-900 text-center">Winner</div>
            </div>
            
            {t.comparison.metrics.map((metric, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 py-4 border-b border-gray-200">
                <div className="text-gray-700">{metric.feature}</div>
                <div className="text-blue-600 font-semibold text-center">{metric.safeconnect}</div>
                <div className="text-gray-600 text-center">{metric.traditional}</div>
                <div className="text-center">
                  {metric.winner === 'safeconnect' ? (
                    <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                  ) : (
                    <Star className="h-6 w-6 text-gray-400 mx-auto" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Position */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-center mb-8">
            {t.marketPosition.title}
          </h3>
          <p className="text-xl text-blue-100 text-center mb-12">
            {t.marketPosition.subtitle}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.marketPosition.points.map((point, index) => (
              <div key={index} className="flex items-start space-x-3">
                <TrendingUp className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                <span className="text-blue-100">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;