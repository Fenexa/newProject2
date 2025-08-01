import React from 'react';
import { Shield, Award, Users, Lock, Zap, HeartHandshake } from 'lucide-react';

interface WhyChooseUsProps {
  language: 'en' | 'de';
}

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ language }) => {
  const content = {
    en: {
      title: 'Why Choose Fenexa',
      subtitle: 'Trusted by thousands, built for everyone',
      reasons: [
        {
          icon: Shield,
          title: 'Privacy by Design',
          description: 'We never collect, store, or sell your personal data. Your privacy is our foundation, not an afterthought.'
        },
        {
          icon: Award,
          title: 'Expert Team',
          description: 'Our team includes former cybersecurity professionals from leading tech companies and government agencies.'
        },
        {
          icon: Users,
          title: 'User-Friendly',
          description: 'Complex security made simple. Our solutions work seamlessly in the background without disrupting your digital life.'
        },
        {
          icon: Lock,
          title: 'Military-Grade Security',
          description: 'Enterprise-level protection using the same security standards trusted by governments and Fortune 500 companies.'
        },
        {
          icon: Zap,
          title: 'Real-Time Protection',
          description: 'AI-powered threat detection that adapts and responds to new attacks faster than traditional security solutions.'
        },
        {
          icon: HeartHandshake,
          title: '24/7 Support',
          description: 'Our dedicated support team is always available to help you stay secure, with multilingual assistance.'
        }
      ],
      trustBadges: [
        'ISO 27001 Certified',
        'GDPR Compliant',
        'SOC 2 Type II',
        'Privacy Shield'
      ]
    },
    de: {
      title: 'Warum Fenexa wählen',
      subtitle: 'Vertraut von Tausenden, gebaut für alle',
      reasons: [
        {
          icon: Shield,
          title: 'Privacy by Design',
          description: 'Wir sammeln, speichern oder verkaufen niemals Ihre persönlichen Daten. Ihre Privatsphäre ist unser Fundament, kein Nachgedanke.'
        },
        {
          icon: Award,
          title: 'Expertenteam',
          description: 'Unser Team umfasst ehemalige Cybersicherheitsprofis von führenden Tech-Unternehmen und Regierungsbehörden.'
        },
        {
          icon: Users,
          title: 'Benutzerfreundlich',
          description: 'Komplexe Sicherheit einfach gemacht. Unsere Lösungen arbeiten nahtlos im Hintergrund, ohne Ihr digitales Leben zu stören.'
        },
        {
          icon: Lock,
          title: 'Militärische Sicherheit',
          description: 'Schutz auf Unternehmensebene mit denselben Sicherheitsstandards, denen Regierungen und Fortune-500-Unternehmen vertrauen.'
        },
        {
          icon: Zap,
          title: 'Echtzeit-Schutz',
          description: 'KI-gestützte Bedrohungserkennung, die sich anpasst und schneller auf neue Angriffe reagiert als herkömmliche Sicherheitslösungen.'
        },
        {
          icon: HeartHandshake,
          title: '24/7 Support',
          description: 'Unser engagiertes Support-Team ist immer verfügbar, um Ihnen zu helfen, sicher zu bleiben, mit mehrsprachiger Unterstützung.'
        }
      ],
      trustBadges: [
        'ISO 27001 Zertifiziert',
        'DSGVO-konform',
        'SOC 2 Type II',
        'Privacy Shield'
      ]
    }
  };

  const t = content[language];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.title}
          </h2>
          <p className="text-xl text-blue-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {t.reasons.map((reason, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl hover:bg-blue-50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors">
                  <reason.icon className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            {language === 'en' ? 'Compliance & Certifications' : 'Compliance & Zertifizierungen'}
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {t.trustBadges.map((badge, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <p className="text-sm font-medium text-gray-900">
                  {badge}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;