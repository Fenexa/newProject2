import React from 'react';
import { TrendingUp, Users, Globe, Rocket, Mail, Phone } from 'lucide-react';

const InvestorCTA: React.FC = () => {
  const opportunities = [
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
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-palo-blue-900 via-palo-blue-800 to-palo-gray-900 text-white">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="heading-2 text-white mb-6">
            Partner With Us
          </h2>
          <p className="body-large text-palo-blue-200 max-w-4xl mx-auto">
            Fenexa is at the forefront of the next generation of cybersecurity solutions. We're seeking strategic partners and investors who share our vision of making digital security accessible to everyone.
          </p>
        </div>

        {/* Investment Highlights */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-bold mb-6 text-center">
            Investment Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Series A funding round open',
              '$2.5M ARR with 300% YoY growth',
              '15,000+ active users',
              'Patent-pending AI technology',
              'Experienced founding team',
              'Strategic partnerships ready'
            ].map((point, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                <span className="text-palo-blue-100">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Opportunities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {opportunities.map((opportunity, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-palo-blue-500/20 rounded-full">
                  <opportunity.icon className="h-8 w-8 text-palo-blue-300" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">
                    {opportunity.title}
                  </h3>
                  <p className="text-palo-blue-200 leading-relaxed">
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
            Ready to Invest in the Future?
          </h3>
          <p className="text-xl text-palo-blue-200 mb-8 max-w-3xl mx-auto">
            Contact our team to learn more about investment opportunities and strategic partnerships.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <button className="btn-primary bg-white text-palo-blue-600 hover:bg-gray-100 flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>Contact Investment Team</span>
            </button>
            
            <div className="flex items-center space-x-2 text-palo-blue-200">
              <Phone className="h-5 w-5" />
              <span>+49 (0) 123 456 789</span>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-palo-blue-300 mb-2">Direct Contact:</p>
            <p className="text-palo-blue-100 font-semibold">invest@fenexa.io</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestorCTA; 