import React from 'react';
import { Award, Shield, Star, CheckCircle } from 'lucide-react';

const TrustSignals: React.FC = () => {
  const awards = [
    {
      icon: Award,
      title: 'German Cybersecurity Innovation Award 2024',
      description: 'Recognized for breakthrough AI technology',
      year: '2024'
    },
    {
      icon: Shield,
      title: 'GDPR Compliance Certified',
      description: 'Full compliance with EU data protection',
      year: '2024'
    },
    {
      icon: Star,
      title: 'Best Family Security Solution',
      description: 'Awarded by Security Magazine',
      year: '2023'
    }
  ];

  const certifications = [
    'ISO 27001 Certified',
    'SOC 2 Type II Compliant',
    'Privacy Shield Certified',
    'EU-US Data Transfer Approved'
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="body-large text-palo-gray-600 max-w-3xl mx-auto">
            Our commitment to excellence has been recognized by leading organizations and trusted by thousands of families worldwide.
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {awards.map((award, index) => (
            <div key={index} className="card p-8 text-center group">
              <div className="inline-flex p-4 bg-palo-blue-100 rounded-full mb-6 group-hover:bg-palo-blue-200 transition-colors duration-200">
                <award.icon className="w-8 h-8 text-palo-blue-600" />
              </div>
              
              <h3 className="heading-3 mb-4">
                {award.title}
              </h3>
              
              <p className="body-medium text-palo-gray-600 mb-4">
                {award.description}
              </p>
              
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-palo-blue-50 text-palo-blue-700">
                {award.year}
              </span>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-palo-gray-50 rounded-2xl p-8 md:p-12 mb-16">
          <h3 className="heading-3 text-center mb-8">
            Certifications & Compliance
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-palo-gray-700 font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Logos */}
        <div className="text-center">
          <h3 className="heading-3 mb-8">
            Trusted by Leading Organizations
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex items-center justify-center">
                <div className="w-24 h-12 bg-palo-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-palo-gray-500 font-semibold text-sm">Partner {i + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals; 