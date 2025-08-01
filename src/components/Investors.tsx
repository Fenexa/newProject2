import React from 'react';
import { TrendingUp, Users, Globe, Rocket, Mail, Phone, DollarSign, Target, Award, Zap } from 'lucide-react';

interface InvestorsProps {
  language: 'en' | 'de';
}

const Investors: React.FC<InvestorsProps> = ({ language }) => {
  const content = {
    en: {
      title: 'Partner With Us',
      subtitle: 'Join the cybersecurity revolution',
      description: 'Fenexa is at the forefront of the next generation of cybersecurity solutions. We\'re seeking strategic partners and investors who share our vision of making digital security accessible to everyone.',
      metrics: [
        {
          icon: DollarSign,
          value: '$345.4B',
          label: 'Global Cybersecurity Market (2026)',
          description: 'Fastest growing segment in tech'
        },
        {
          icon: Target,
          value: '4.1B',
          label: 'People Affected by Scams',
          description: 'Our target market size'
        },
        {
          icon: Award,
          value: '99.9%',
          label: 'Detection Rate',
          description: 'Superior to traditional solutions'
        },
        {
          icon: Zap,
          value: '5min',
          label: 'Setup Time',
          description: 'Faster than competitors'
        }
      ],
      opportunities: [
        {
          icon: TrendingUp,
          title: 'Massive Market Opportunity',
          description: 'The global cybersecurity market is projected to reach $345.4 billion by 2026, with consumer security being the fastest-growing segment at 15.2% CAGR.'
        },
        {
          icon: Users,
          title: 'Underserved Demographic',
          description: 'Millions of families and seniors lack adequate cybersecurity protection. We\'re building solutions specifically for this underserved demographic with $2.3B annual fraud losses.'
        },
        {
          icon: Globe,
          title: 'Global Expansion Strategy',
          description: 'Starting in Germany (€203B market) and expanding across Europe, with plans for North American and Asian markets by 2026. Multi-language support ready.'
        },
        {
          icon: Rocket,
          title: 'Proven Technology Stack',
          description: 'Our AI-powered platform has demonstrated 99.9% threat detection rates compared to 85% industry average. Patented algorithms and real-time learning capabilities.'
        }
      ],
      investment: {
        title: 'Investment Highlights',
        points: [
          'Series A funding round open',
          '$2.5M ARR with 300% YoY growth',
          '15,000+ active users',
          'Patent-pending AI technology',
          'Experienced founding team',
          'Strategic partnerships ready'
        ]
      },
      cta: {
        title: 'Ready to Invest in the Future?',
        description: 'Contact our team to learn more about investment opportunities and strategic partnerships.',
        button: 'Contact Investment Team',
        email: 'invest@fenexa.io',
        phone: '+49 (0) 123 456 789'
      }
    },
    de: {
      title: 'Werden Sie unser Partner',
      subtitle: 'Schließen Sie sich der Cybersicherheitsrevolution an',
      description: 'Fenexa steht an der Spitze der nächsten Generation von Cybersicherheitslösungen. Wir suchen strategische Partner und Investoren, die unsere Vision teilen, digitale Sicherheit für alle zugänglich zu machen.',
      metrics: [
        {
          icon: DollarSign,
          value: '$345.4B',
          label: 'Globaler Cybersicherheitsmarkt (2026)',
          description: 'Schnellstes wachsendes Tech-Segment'
        },
        {
          icon: Target,
          value: '4.1B',
          label: 'Von Betrug betroffene Menschen',
          description: 'Unsere Zielmarktgröße'
        },
        {
          icon: Award,
          value: '99.9%',
          label: 'Erkennungsrate',
          description: 'Überlegen zu traditionellen Lösungen'
        },
        {
          icon: Zap,
          value: '5min',
          label: 'Einrichtungszeit',
          description: 'Schneller als Konkurrenten'
        }
      ],
      opportunities: [
        {
          icon: TrendingUp,
          title: 'Massive Marktchance',
          description: 'Der globale Cybersicherheitsmarkt soll bis 2026 345,4 Milliarden Dollar erreichen, wobei Verbrauchersicherheit das am schnellsten wachsende Segment mit 15,2% CAGR ist.'
        },
        {
          icon: Users,
          title: 'Unterversorgte Zielgruppe',
          description: 'Millionen von Familien und Senioren fehlt angemessener Cybersicherheitsschutz. Wir entwickeln Lösungen speziell für diese unterversorgte Zielgruppe mit 2,3 Mrd. € jährlichen Betrugsverlusten.'
        },
        {
          icon: Globe,
          title: 'Globale Expansionsstrategie',
          description: 'Beginnend in Deutschland (€203B Markt) und Expansion in ganz Europa, mit Plänen für nordamerikanische und asiatische Märkte bis 2026. Mehrsprachige Unterstützung bereit.'
        },
        {
          icon: Rocket,
          title: 'Bewährte Technologie',
          description: 'Unsere KI-gestützte Plattform hat 99,9% Bedrohungserkennungsraten im Vergleich zu 85% Branchendurchschnitt gezeigt. Patentierte Algorithmen und Echtzeit-Lernfähigkeiten.'
        }
      ],
      investment: {
        title: 'Investment-Highlights',
        points: [
          'Series A Finanzierungsrunde offen',
          '$2.5M ARR mit 300% YoY Wachstum',
          '15.000+ aktive Nutzer',
          'Patent-pending KI-Technologie',
          'Erfahrenes Gründungsteam',
          'Strategische Partnerschaften bereit'
        ]
      },
      cta: {
        title: 'Bereit, in die Zukunft zu investieren?',
        description: 'Kontaktieren Sie unser Team, um mehr über Investitionsmöglichkeiten und strategische Partnerschaften zu erfahren.',
        button: 'Investment-Team kontaktieren',
        email: 'invest@fenexa.io',
        phone: '+49 (0) 123 456 789'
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

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.metrics.map((metric, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center hover:bg-white/20 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <metric.icon className="h-8 w-8 text-blue-300" />
              </div>
              <div className="text-3xl font-bold text-blue-300 mb-2">
                {metric.value}
              </div>
              <div className="text-sm font-semibold mb-1">
                {metric.label}
              </div>
              <div className="text-xs text-gray-400">
                {metric.description}
              </div>
            </div>
          ))}
        </div>

        {/* Investment Highlights */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-bold mb-6 text-center">
            {t.investment.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.investment.points.map((point, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                <span className="text-gray-300">{point}</span>
              </div>
            ))}
          </div>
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
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>{t.cta.button}</span>
            </button>
            
            <div className="flex items-center space-x-2 text-gray-300">
              <Phone className="h-5 w-5" />
              <span>{t.cta.phone}</span>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-gray-400 mb-2">Direct Contact:</p>
            <p className="text-blue-300 font-semibold">{t.cta.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Investors;