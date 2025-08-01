import React from 'react';
import { Play, Shield, Brain, Users, Lock } from 'lucide-react';

const ProductShowcase: React.FC = () => {
  return (
    <section className="section-padding bg-palo-gray-50">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-palo-blue-100 text-palo-blue-700 px-4 py-2 rounded-full">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">SafeConnect Demo</span>
            </div>
            
            <h2 className="heading-2">
              See SafeConnect in
              <span className="text-gradient block">Action</span>
            </h2>
            
            <p className="body-large text-palo-gray-600">
              Watch how our AI-powered platform protects families from phone and SMS fraud in real-time. See the technology that's trusted by 15,000+ families worldwide.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-palo-gray-700">Real-time threat detection</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-palo-gray-700">Family dashboard integration</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-palo-gray-700">Instant alert system</span>
              </div>
            </div>
            
            <button className="btn-primary flex items-center space-x-2">
              <Play className="w-4 h-4" />
              <span>Watch Demo</span>
            </button>
          </div>
          
          {/* Right Column - Demo Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-palo-gray-200">
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-palo-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Play className="w-8 h-8 text-palo-blue-600" />
                </div>
                
                <h3 className="text-xl font-semibold text-palo-gray-900">
                  Live Demo
                </h3>
                
                <p className="text-palo-gray-600">
                  See SafeConnect block a scam call in real-time
                </p>
                
                <div className="bg-palo-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-palo-gray-700">Detection Status</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-green-600 font-medium">Active</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-palo-gray-600">Threats Blocked Today</span>
                      <span className="font-semibold text-palo-gray-900">3</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-palo-gray-600">Detection Rate</span>
                      <span className="font-semibold text-palo-gray-900">99.9%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              LIVE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase; 