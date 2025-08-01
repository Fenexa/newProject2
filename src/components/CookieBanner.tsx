import React from 'react';
import { X, Shield, Settings } from 'lucide-react';

interface CookieBannerProps {
  onAccept: () => void;
}

const CookieBanner: React.FC<CookieBannerProps> = ({ onAccept }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-palo-gray-200 shadow-lg z-50">
      <div className="container-max py-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
          {/* Content */}
          <div className="flex items-start space-x-4 flex-1">
            <div className="p-2 bg-palo-blue-100 rounded-full">
              <Shield className="w-5 h-5 text-palo-blue-600" />
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-palo-gray-900 mb-2">
                We use cookies to enhance your experience
              </h3>
              <p className="text-sm text-palo-gray-600 leading-relaxed">
                We use essential cookies to make our site work. We'd also like to set optional analytics cookies to help us improve it. We won't set optional cookies unless you enable them. Using this tool will set a cookie on your device to remember your preferences.
              </p>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-3">
            <button className="btn-ghost text-sm flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Customize</span>
            </button>
            
            <button
              onClick={onAccept}
              className="btn-primary text-sm"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner; 