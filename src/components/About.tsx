import React from 'react';
import { Users, Globe, Award, Shield } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-palo-blue-100 text-palo-blue-700 px-4 py-2 rounded-full">
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">About Fenexa</span>
            </div>
            
            <h2 className="heading-2">
              Protecting Families Through
              <span className="text-gradient block">Innovation</span>
            </h2>
            
            <p className="body-large text-palo-gray-600">
              Founded in 2023, Fenexa is a German cybersecurity startup focused on protecting vulnerable populations from digital threats. Our mission is to make enterprise-grade security accessible to everyone.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-palo-gray-900 mb-2">Our Mission</h3>
                  <p className="text-palo-gray-600">To protect families, seniors, and organizations from phone and SMS fraud through AI-powered solutions that are both powerful and easy to use.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Globe className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-palo-gray-900 mb-2">Our Vision</h3>
                  <p className="text-palo-gray-600">A world where everyone can communicate safely without fear of scams or fraud, regardless of their technical expertise.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-100 rounded-full">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-palo-gray-900 mb-2">Our Team</h3>
                  <p className="text-palo-gray-600">Founded by cybersecurity experts with backgrounds in law enforcement, AI research, and consumer protection. We combine technical expertise with real-world understanding of fraud patterns.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-palo-blue-50 to-palo-gray-50 rounded-2xl p-8">
              <div className="text-center space-y-6">
                <div className="w-24 h-24 bg-palo-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white text-2xl font-bold">F</span>
                </div>
                
                <h3 className="text-2xl font-bold text-palo-gray-900">
                  Fenexa Team
                </h3>
                
                <p className="text-palo-gray-600">
                  Cybersecurity experts with real-world experience in protecting families and organizations.
                </p>
                
                <div className="grid grid-cols-3 gap-4 pt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-palo-blue-600">15,000+</div>
                    <div className="text-sm text-palo-gray-600">Families Protected</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-palo-blue-600">99.9%</div>
                    <div className="text-sm text-palo-gray-600">Detection Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-palo-blue-600">24/7</div>
                    <div className="text-sm text-palo-gray-600">Protection</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 