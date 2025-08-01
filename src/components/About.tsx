import React from 'react';
import { Shield, Users, Globe, Award, Star, Quote } from 'lucide-react';

interface AboutProps {
  language: 'en' | 'de';
}

const About: React.FC<AboutProps> = ({ language }) => {
  const content = {
    en: {
      title: 'About Fenexa',
      subtitle: 'Protecting families through innovation',
      description: 'Founded in 2023, Fenexa is a German cybersecurity startup focused on protecting vulnerable populations from digital threats. Our mission is to make enterprise-grade security accessible to everyone.',
      mission: 'Our Mission',
      missionText: 'To protect families, seniors, and organizations from phone and SMS fraud through AI-powered solutions that are both powerful and easy to use.',
      vision: 'Our Vision',
      visionText: 'A world where everyone can communicate safely without fear of scams or fraud, regardless of their technical expertise.',
      team: 'Our Team',
      teamText: 'Founded by cybersecurity experts with backgrounds in law enforcement, AI research, and consumer protection. We combine technical expertise with real-world understanding of fraud patterns.',
      testimonials: [
        {
          name: 'Sarah Müller',
          role: 'Family Caregiver',
          content: 'SafeConnect has given me peace of mind knowing my elderly parents are protected from scams. The family dashboard is brilliant!',
          rating: 5
        },
        {
          name: 'Dr. Michael Weber',
          role: 'Cybersecurity Expert',
          content: 'The AI detection rate is impressive. This is exactly what the market needs - protection that actually works.',
          rating: 5
        },
        {
          name: 'Anna Schmidt',
          role: 'Senior User',
          content: 'I was skeptical at first, but SafeConnect is so easy to use. It caught a scam call just last week!',
          rating: 5
        }
      ],
      stats: [
        { value: '15,000+', label: 'Protected Users' },
        { value: '99.9%', label: 'Detection Rate' },
        { value: '€2.3B', label: 'Fraud Prevented' },
        { value: '24/7', label: 'Protection' }
      ]
    },
    de: {
      title: 'Über Fenexa',
      subtitle: 'Familien durch Innovation schützen',
      description: 'Gegründet 2023 ist Fenexa ein deutsches Cybersicherheits-Startup, das sich auf den Schutz gefährdeter Bevölkerungsgruppen vor digitalen Bedrohungen konzentriert. Unsere Mission ist es, Enterprise-Grade-Sicherheit für alle zugänglich zu machen.',
      mission: 'Unsere Mission',
      missionText: 'Familien, Senioren und Organisationen vor Telefon- und SMS-Betrug durch KI-gestützte Lösungen zu schützen, die sowohl leistungsstark als auch benutzerfreundlich sind.',
      vision: 'Unsere Vision',
      visionText: 'Eine Welt, in der jeder sicher kommunizieren kann, ohne Angst vor Betrug zu haben, unabhängig von technischen Kenntnissen.',
      team: 'Unser Team',
      teamText: 'Gegründet von Cybersicherheitsexperten mit Hintergründen in Strafverfolgung, KI-Forschung und Verbraucherschutz. Wir kombinieren technisches Fachwissen mit realem Verständnis von Betrugsmustern.',
      testimonials: [
        {
          name: 'Sarah Müller',
          role: 'Familienbetreuerin',
          content: 'SafeConnect gibt mir Seelenfrieden, da ich weiß, dass meine älteren Eltern vor Betrug geschützt sind. Das Familien-Dashboard ist brillant!',
          rating: 5
        },
        {
          name: 'Dr. Michael Weber',
          role: 'Cybersicherheitsexperte',
          content: 'Die KI-Erkennungsrate ist beeindruckend. Das ist genau das, was der Markt braucht - Schutz, der wirklich funktioniert.',
          rating: 5
        },
        {
          name: 'Anna Schmidt',
          role: 'Senior-Nutzerin',
          content: 'Ich war zunächst skeptisch, aber SafeConnect ist so einfach zu bedienen. Es hat erst letzte Woche einen Betrugsanruf abgefangen!',
          rating: 5
        }
      ],
      stats: [
        { value: '15.000+', label: 'Geschützte Nutzer' },
        { value: '99,9%', label: 'Erkennungsrate' },
        { value: '€2,3B', label: 'Verhinderter Betrug' },
        { value: '24/7', label: 'Schutz' }
      ]
    }
  };

  const t = content[language];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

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

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-gray-50 p-8 rounded-xl">
            <div className="flex items-center mb-4">
              <Shield className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">{t.mission}</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">{t.missionText}</p>
          </div>
          
          <div className="bg-gray-50 p-8 rounded-xl">
            <div className="flex items-center mb-4">
              <Globe className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">{t.vision}</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">{t.visionText}</p>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-blue-50 p-8 rounded-xl mb-20">
          <div className="flex items-center mb-6">
            <Users className="h-8 w-8 text-blue-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">{t.team}</h3>
          </div>
          <p className="text-gray-600 leading-relaxed">{t.teamText}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {t.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            {language === 'en' ? 'What Our Users Say' : 'Was unsere Nutzer sagen'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <Quote className="h-6 w-6 text-blue-600 mr-2" />
                  <div className="flex ml-auto">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-xl text-center">
          <Award className="h-12 w-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">
            {language === 'en' ? 'Awards & Recognition' : 'Auszeichnungen & Anerkennung'}
          </h3>
          <p className="text-blue-100">
            {language === 'en' 
              ? 'Winner of the 2024 German Cybersecurity Innovation Award'
              : 'Gewinner des Deutschen Cybersicherheits-Innovationspreises 2024'
            }
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;