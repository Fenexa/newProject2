import React from 'react';
import { Play, Shield, Users, Globe, Award } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden hero-gradient text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute inset-0 bg-pattern opacity-20"></div>
      
      {/* Content */}
      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[600px] py-20">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium">Trusted by 15,000+ families</span>
            </div>
            
            {/* Main Headline */}
            <h1 className="heading-1 text-white">
              Protect Your Family from
              <span className="text-gradient block">Phone & SMS Fraud</span>
            </h1>
            
            {/* Subtitle */}
            <p className="body-large text-white/90 max-w-2xl">
              SafeConnect by Fenexa uses advanced AI to detect and block scams, phishing, and suspicious contacts in real-time—before they can cause harm to your loved ones.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary bg-white text-fenexa-blue hover:bg-gray-100">
                Start Free Trial
              </button>
              <button className="btn-secondary border-white text-white hover:bg-white hover:text-fenexa-blue">
                <Play className="w-4 h-4 mr-2" />
                Watch Demo
              </button>
            </div>
            
            {/* Social Proof */}
            <div className="flex items-center space-x-8 pt-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm text-white/80">99.9% Detection Rate</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm text-white/80">5-Minute Setup</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm text-white/80">GDPR Compliant</span>
              </div>
            </div>
          </div>
          
          {/* Right Column - Visual Content */}
          <div className="relative">
            {/* Main Visual */}
            <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-center space-y-6">
                {/* App Mockup */}
                <div className="relative mx-auto w-64 h-96 bg-white rounded-2xl shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white"></div>
                  <div className="relative p-6 space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 bg-fenexa-blue rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">F</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">SafeConnect</div>
                    </div>
                    
                    {/* Status */}
                    <div className="bg-green-100 rounded-lg p-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm font-medium text-green-800">Protected</span>
                      </div>
                      <p className="text-xs text-green-600 mt-1">No threats detected</p>
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">15,000+</div>
                        <div className="text-xs text-gray-600">Families Protected</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">99.9%</div>
                        <div className="text-xs text-gray-600">Detection Rate</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                  LIVE
                </div>
                <div className="absolute -bottom-4 -left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  AI-Powered
                </div>
              </div>
            </div>
            
            {/* Background Decorative Elements */}
            <div className="absolute -top-8 -right-8 w-16 h-16 bg-blue-400/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-purple-400/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-16 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            fill="currentColor"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            fill="currentColor"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero; 