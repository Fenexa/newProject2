import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, AlertTriangle, DollarSign, Users, Shield, Globe } from 'lucide-react';

const Stats: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    globalDamage: 0,
    germanyLoss: 0,
    attacksPerDay: 0,
    peopleAffected: 0,
    familiesProtected: 0,
    detectionRate: 0
  });
  
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    {
      icon: DollarSign,
      value: '$10.5T',
      label: 'Global cybercrime damages by 2025',
      source: 'Cybersecurity Ventures',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      icon: TrendingUp,
      value: '€203B',
      label: 'Annual losses in Germany (2023)',
      source: 'Bitkom Research',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: AlertTriangle,
      value: '4,000+',
      label: 'Cyberattacks per day globally',
      source: 'University of Maryland',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      icon: Users,
      value: '4.1B',
      label: 'People affected by data breaches',
      source: 'Risk Based Security',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Shield,
      value: '15,000+',
      label: 'Families protected by SafeConnect',
      source: 'Fenexa Analytics',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Globe,
      value: '99.9%',
      label: 'SafeConnect detection rate',
      source: 'Independent Testing',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateCounters = () => {
    const duration = 2000;
    const targets = {
      globalDamage: 10.5,
      germanyLoss: 203,
      attacksPerDay: 4000,
      peopleAffected: 4.1,
      familiesProtected: 15000,
      detectionRate: 99.9
    };

    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      setCounts({
        globalDamage: targets.globalDamage * progress,
        germanyLoss: targets.germanyLoss * progress,
        attacksPerDay: targets.attacksPerDay * progress,
        peopleAffected: targets.peopleAffected * progress,
        familiesProtected: targets.familiesProtected * progress,
        detectionRate: targets.detectionRate * progress
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  };

  return (
    <section ref={sectionRef} className="section-padding bg-palo-gray-900 text-white">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="heading-2 text-white mb-6">
            The Cybercrime Reality
          </h2>
          <p className="body-large text-palo-gray-300 max-w-3xl mx-auto">
            Understanding the scale of digital threats and how SafeConnect provides protection
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-palo-gray-800 p-8 rounded-xl hover:bg-palo-gray-700 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-full ${stat.bgColor} bg-opacity-20`}>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className="flex-1">
                  <div className={`text-3xl md:text-4xl font-bold mb-2 ${stat.color}`}>
                    {index === 0 && `$${counts.globalDamage.toFixed(1)}T`}
                    {index === 1 && `€${Math.round(counts.germanyLoss)}B`}
                    {index === 2 && `${Math.round(counts.attacksPerDay).toLocaleString()}+`}
                    {index === 3 && `${counts.peopleAffected.toFixed(1)}B`}
                    {index === 4 && `${Math.round(counts.familiesProtected).toLocaleString()}+`}
                    {index === 5 && `${counts.detectionRate.toFixed(1)}%`}
                  </div>
                  
                  <p className="text-palo-gray-300 mb-4 leading-relaxed">
                    {stat.label}
                  </p>
                  
                  <p className="text-sm text-palo-gray-400">
                    Source: {stat.source}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="body-large text-palo-gray-300 mb-8">
            Don't become another statistic. Protect yourself with SafeConnect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Get Protected Now
            </button>
            <button className="btn-secondary border-white text-white hover:bg-white hover:text-palo-gray-900">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats; 