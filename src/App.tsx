import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Stats from './components/Stats';
import TrustSignals from './components/TrustSignals';
import ProductShowcase from './components/ProductShowcase';
import InvestorCTA from './components/InvestorCTA';
import About from './components/About';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';

function App() {
  const [showCookieBanner, setShowCookieBanner] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAcceptCookies = () => {
    setShowCookieBanner(false);
    localStorage.setItem('cookiesAccepted', 'true');
  };

  useEffect(() => {
    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    if (cookiesAccepted) {
      setShowCookieBanner(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header isScrolled={isScrolled} />
      
      <main>
        <Hero />
        <Features />
        <Stats />
        <TrustSignals />
        <ProductShowcase />
        <InvestorCTA />
        <About />
      </main>
      
      <Footer />
      
      {showCookieBanner && (
        <CookieBanner onAccept={handleAcceptCookies} />
      )}
    </div>
  );
}

export default App;
