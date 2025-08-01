import React from 'react';
import { Shield, Smartphone, Users, Brain, Lock, Eye, Play, CheckCircle } from 'lucide-react';

interface ProductProps {
  language: 'en' | 'de';
}

const Product: React.FC<ProductProps> = ({ language }) => {
  const content = {
    en: {
      title: 'SafeConnect',
      subtitle: 'AI-Powered Protection for Everyone',
      description: 'SafeConnect is our flagship cybersecurity solution that combines advanced AI technology with user-friendly design to protect what matters most.',
      demoTitle: 'See SafeConnect in Action',
      demoSubtitle: 'Watch how our AI protects your family in real-time',
      demoFeatures: [
        'Real-time scam detection',
        'Instant family alerts',
        'One-tap approval system',
        'Privacy-first design'
      ],
      watchDemo: 'Watch 2-Min Demo',
      howItWorks: 'How It Works',
      features: [
        {
          icon: Brain,
          title: 'AI-Powered Detection',
          description: 'Advanced machine learning algorithms detect and prevent threats in real-time, adapting to new attack patterns.'
        },
        {
          icon: Users,
          title: 'Family Protection',
          description: 'Comprehensive protection for all family members, with special features designed for seniors and children.'
        },
        {
          icon: Smartphone,
          title: 'Multi-Device Coverage',
          description: 'Seamless protection across all devices - smartphones, tablets, computers, and IoT devices.'
        },
        {
          icon: Lock,
          title: 'Privacy by Design',
          description: 'Your data stays private. We protect without collecting or storing personal information.'
        },
        {
          icon: Eye,
          title: 'Real-Time Monitoring',
          description: '24/7 monitoring with instant alerts and automated responses to emerging threats.'
        },
        {
          icon: Shield,
          title: 'Enterprise Grade',
          description: 'Military-grade encryption and security protocols trusted by organizations worldwide.'
        }
      ],
      steps: [
        {
          number: '01',
          title: 'Install & Setup',
          description: 'Quick 5-minute installation across all your devices with guided setup.'
        },
        {
          number: '02',
          title: 'AI Learning',
          description: 'Our AI learns your digital habits to provide personalized protection.'
        },
        {
          number: '03',
          title: 'Continuous Protection',
          description: 'Enjoy peace of mind with 24/7 automated protection and monitoring.'
        }
      ]
    },
    de: {
      title: 'SafeConnect',
      subtitle: 'KI-gestützter Schutz für alle',
      description: 'SafeConnect ist unsere Flaggschiff-Cybersicherheitslösung, die fortschrittliche KI-Technologie mit benutzerfreundlichem Design kombiniert, um das zu schützen, was am wichtigsten ist.',
      demoTitle: 'SafeConnect in Aktion sehen',
      demoSubtitle: 'Sehen Sie, wie unsere KI Ihre Familie in Echtzeit schützt',
      demoFeatures: [
        'Echtzeit-Betrugserkennung',
        'Sofortige Familienwarnungen',
        'Ein-Klick-Genehmigungssystem',
        'Datenschutz-zuerst-Design'
      ],
      watchDemo: '2-Min Demo ansehen',
      howItWorks: 'So funktioniert es',
      features: [
        {
          icon: Brain,
          title: 'KI-gestützte Erkennung',
          description: 'Fortschrittliche Machine-Learning-Algorithmen erkennen und verhindern Bedrohungen in Echtzeit und passen sich an neue Angriffsmuster an.'
        },
        {
          icon: Users,
          title: 'Familienschutz',
          description: 'Umfassender Schutz für alle Familienmitglieder mit speziellen Funktionen für Senioren und Kinder.'
        },
        {
          icon: Smartphone,
          title: 'Multi-Geräte-Abdeckung',
          description: 'Nahtloser Schutz auf allen Geräten - Smartphones, Tablets, Computer und IoT-Geräte.'
        },
        {
          icon: Lock,
          title: 'Privacy by Design',
          description: 'Ihre Daten bleiben privat. Wir schützen, ohne persönliche Informationen zu sammeln oder zu speichern.'
        },
        {
          icon: Eye,
          title: 'Echtzeit-Überwachung',
          description: '24/7-Überwachung mit sofortigen Warnungen und automatisierten Reaktionen auf neue Bedrohungen.'
        },
        {
          icon: Shield,
          title: 'Enterprise-Klasse',
          description: 'Militärische Verschlüsselung und Sicherheitsprotokolle, denen Organisationen weltweit vertrauen.'
        }
      ],
      steps: [
        {
          number: '01',
          title: 'Installation & Setup',
          description: 'Schnelle 5-Minuten-Installation auf allen Ihren Geräten mit geführtem Setup.'
        },
        {
          number: '02',
          title: 'KI-Lernen',
          description: 'Unsere KI lernt Ihre digitalen Gewohnheiten, um personalisierten Schutz zu bieten.'
        },
        {
          number: '03',
          title: 'Kontinuierlicher Schutz',
          description: 'Genießen Sie Seelenfrieden mit 24/7 automatisiertem Schutz und Überwachung.'
        }
      ]
    }
  };

  const t = content[language];

  return (
    <section id="product" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Demo Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 mb-20 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t.demoTitle}
              </h3>
              <p className="text-xl text-gray-600 mb-8">
                {t.demoSubtitle}
              </p>
              
              <div className="space-y-4 mb-8">
                {t.demoFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg flex items-center space-x-2">
                <Play className="h-5 w-5" />
                <span>{t.watchDemo}</span>
              </button>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-8 text-white">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="h-8 w-8" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2">Live Demo</h4>
                  <p className="text-blue-100">See SafeConnect block a scam call in real-time</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                LIVE
              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Shield className="h-16 w-16 text-blue-600" />
          </div>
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

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {t.features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {t.howItWorks}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.steps.map((step, index) => (
              <div key={index} className="text-center relative">
                {/* Step Number */}
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                    {step.number}
                  </div>
                </div>
                
                {/* Connector Line */}
                {index < t.steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-blue-200 transform translate-x-8"></div>
                )}
                
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;