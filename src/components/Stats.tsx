import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, AlertTriangle, DollarSign, Users } from 'lucide-react';

interface StatsProps {
  language: 'en' | 'de';
}

const Stats: React.FC<StatsProps> = ({ language }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    globalDamage: 0,
    germanyLoss: 0,
    attacksPerDay: 0,
    peopleAffected: 0
  });
  
  const sectionRef = useRef<HTMLDivElement>(null);

  const content = {
    en: {
      title: 'The Cybercrime Reality',
      subtitle: 'Understanding the scale of digital threats',
      stats: [
        {
          icon: DollarSign,
          value: '$10.5T',
          label: 'Global cybercrime damages by 2025',
          source: 'Cybersecurity Ventures',
          color: 'text-red-600'
        },
        {
          icon: TrendingUp,
          value: '€203B',
          label: 'Annual losses in Germany (2023)',
          source: 'Bitkom Research',
          color: 'text-orange-600'
        },
        {
          icon: AlertTriangle,
          value: '4,000+',
          label: 'Cyberattacks per day globally',
          source: 'University of Maryland',
          color: 'text-yellow-600'
        },
        {
          icon: Users,
          value: '4.1B',
          label: 'People affected by data breaches',
          source: 'Risk Based Security',
          color: 'text-purple-600'
        }
      ]
    },
    de: {
      title: 'Die Cyberkriminalitäts-Realität',
      subtitle: 'Das Ausmaß digitaler Bedrohungen verstehen',
      stats: [
        {
          icon: DollarSign,
          value: '$10.5T',
          label: 'Globale Cyberkriminalitätsschäden bis 2025',
          source: 'Cybersecurity Ventures',
          color: 'text-red-600'
        },
        {
          icon: TrendingUp,
          value: '€203B',
          label: 'Jährliche Verluste in Deutschland (2023)',
          source: 'Bitkom Research',
          color: 'text-orange-600'
        },
        {
          icon: AlertTriangle,
          value: '4.000+',
          label: 'Cyberangriffe pro Tag weltweit',
          source: 'University of Maryland',
          color: 'text-yellow-600'
        },
        {
          icon: Users,
          value: '4.1B',
          label: 'Menschen von Datenlecks betroffen',
          source: 'Risk Based Security',
          color: 'text-purple-600'
        }
      ]
    }
  };

  const t = content[language];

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
      peopleAffected: 4.1
    };

    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      setCounts({
        globalDamage: targets.globalDamage * progress,
        germanyLoss: targets.germanyLoss * progress,
        attacksPerDay: targets.attacksPerDay * progress,
        peopleAffected: targets.peopleAffected * progress
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  };

  return (
    <section ref={sectionRef} className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-800 p-8 rounded-xl text-center hover:bg-gray-700 transition-all duration-300 hover:scale-105"
            >
              <div className="flex justify-center mb-4">
                <stat.icon className={`h-12 w-12 ${stat.color}`} />
              </div>
              
              <div className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color}`}>
                {index === 0 && `$${counts.globalDamage.toFixed(1)}T`}
                {index === 1 && `€${Math.round(counts.germanyLoss)}B`}
                {index === 2 && `${Math.round(counts.attacksPerDay).toLocaleString()}+`}
                {index === 3 && `${counts.peopleAffected.toFixed(1)}B`}
              </div>
              
              <p className="text-gray-300 mb-4 leading-relaxed">
                {stat.label}
              </p>
              
              <p className="text-sm text-gray-400">
                Source: {stat.source}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-xl text-gray-300 mb-8">
            {language === 'en' 
              ? "Don't become another statistic. Protect yourself with SafeConnect."
              : "Werden Sie nicht zu einer weiteren Statistik. Schützen Sie sich mit SafeConnect."
            }
          </p>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
            {language === 'en' ? 'Get Protected Now' : 'Jetzt schützen'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Stats;