import React from 'react';
import { Shield, Users, Globe, Award } from 'lucide-react';

interface AboutProps {
  language: 'en' | 'de';
}

const About: React.FC<AboutProps> = ({ language }) => {
  const content = {
    en: {
      title: 'About Fenexa',
      subtitle: 'Leading the future of cybersecurity',
      description: 'Fenexa is a cutting-edge cybersecurity company dedicated to protecting families, seniors, and organizations from evolving digital threats. Our AI-powered solutions provide comprehensive protection while maintaining ease of use.',
      mission: 'Our Mission',
      missionText: 'To democratize cybersecurity by making advanced protection accessible to everyone, regardless of technical expertise.',
      values: [
        {
          icon: Shield,
          title: 'Security First',
          description: 'Every decision we make prioritizes the security and privacy of our users.'
        },
        {
          icon: Users,
          title: 'User-Centric',
          description: 'We design our solutions with real people in mind, making security simple and intuitive.'
        },
        {
          icon: Globe,
          title: 'Global Impact',
          description: 'Our mission extends worldwide, protecting communities across different cultures and languages.'
        },
        {
          icon: Award,
          title: 'Excellence',
          description: 'We strive for the highest standards in everything we do, from code to customer service.'
        }
      ]
    },
    de: {
      title: 'Über Fenexa',
      subtitle: 'Die Zukunft der Cybersicherheit anführen',
      description: 'Fenexa ist ein hochmodernes Cybersicherheitsunternehmen, das sich dem Schutz von Familien, Senioren und Organisationen vor sich entwickelnden digitalen Bedrohungen widmet. Unsere KI-gestützten Lösungen bieten umfassenden Schutz bei gleichzeitiger Benutzerfreundlichkeit.',
      mission: 'Unsere Mission',
      missionText: 'Cybersicherheit zu demokratisieren, indem wir fortschrittlichen Schutz für alle zugänglich machen, unabhängig von technischer Expertise.',
      values: [
        {
          icon: Shield,
          title: 'Sicherheit zuerst',
          description: 'Jede Entscheidung, die wir treffen, priorisiert die Sicherheit und Privatsphäre unserer Nutzer.'
        },
        {
          icon: Users,
          title: 'Nutzerzentriert',
          description: 'Wir entwickeln unsere Lösungen mit echten Menschen im Kopf und machen Sicherheit einfach und intuitiv.'
        },
        {
          icon: Globe,
          title: 'Globale Wirkung',
          description: 'Unsere Mission erstreckt sich weltweit und schützt Gemeinschaften verschiedener Kulturen und Sprachen.'
        },
        {
          icon: Award,
          title: 'Exzellenz',
          description: 'Wir streben nach höchsten Standards in allem, was wir tun, vom Code bis zum Kundenservice.'
        }
      ]
    }
  };

  const t = content[language];

  return (
    <section id="about" className="py-20 bg-white">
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

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-2xl p-8 md:p-12 mb-16">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {t.mission}
            </h3>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {t.missionText}
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.values.map((value, index) => (
            <div
              key={index}
              className="group text-center p-6 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors">
                  <value.icon className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">
                {value.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;