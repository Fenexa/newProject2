import React from 'react';
import { Shield, Brain, Users, Lock, Eye, Zap, Globe, Award } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Detection',
      description: 'Advanced machine learning algorithms analyze thousands of fraud patterns in real-time, providing 99.9% detection accuracy.',
      highlight: '99.9% Accuracy',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Family Protection',
      description: 'Comprehensive protection for all family members with special features designed for seniors and children.',
      highlight: '15,000+ Families',
      color: 'green'
    },
    {
      icon: Lock,
      title: 'Privacy by Design',
      description: 'GDPR-compliant with end-to-end encryption. Your data never leaves your control.',
      highlight: 'Zero Data Collection',
      color: 'purple'
    },
    {
      icon: Eye,
      title: 'Real-Time Monitoring',
      description: '24/7 monitoring with instant alerts and automated responses to emerging threats.',
      highlight: '5-Second Response',
      color: 'orange'
    },
    {
      icon: Zap,
      title: 'Instant Setup',
      description: 'Get protected in just 5 minutes with our guided setup process.',
      highlight: '5-Minute Setup',
      color: 'yellow'
    },
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'Multi-language support and localized threat detection for international families.',
      highlight: '50+ Countries',
      color: 'indigo'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600',
      yellow: 'bg-yellow-100 text-yellow-600',
      indigo: 'bg-indigo-100 text-indigo-600'
    };
    return colorMap[color as keyof typeof colorMap] || 'bg-gray-100 text-gray-600';
  };

  return (
    <section className="section-padding bg-palo-gray-50">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-palo-blue-100 text-palo-blue-700 px-4 py-2 rounded-full mb-6">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Why Choose SafeConnect</span>
          </div>
          
          <h2 className="heading-2 mb-6">
            Advanced Protection for
            <span className="text-gradient block">Modern Families</span>
          </h2>
          
          <p className="body-large max-w-3xl mx-auto text-palo-gray-600">
            SafeConnect combines cutting-edge AI technology with real-world expertise to deliver unmatched protection for your family.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card card-hover p-8 group cursor-pointer"
            >
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl mb-6 ${getColorClasses(feature.color)}`}>
                <feature.icon className="w-8 h-8" />
              </div>
              
              {/* Content */}
              <div className="space-y-4">
                <h3 className="heading-3 group-hover:text-palo-blue-600 transition-colors duration-200">
                  {feature.title}
                </h3>
                
                <p className="body-medium text-palo-gray-600">
                  {feature.description}
                </p>
                
                <div className="pt-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-palo-blue-50 text-palo-blue-700">
                    {feature.highlight}
                  </span>
                </div>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-palo-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-4">
            <button className="btn-primary">
              Start Free Trial
            </button>
            <button className="btn-secondary">
              View All Features
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features; 