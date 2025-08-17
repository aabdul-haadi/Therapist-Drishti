import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Quiz from './components/Quiz';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [showFloatingCTA, setShowFloatingCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingCTA(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar onNavigate={scrollToSection} />

      {/* Floating CTA */}
      {showFloatingCTA && (
        <button
          onClick={() => scrollToSection('contact')}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-6 py-3 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 z-40 animate-pulse"
        >
          <Calendar className="w-5 h-5 inline mr-2" />
          Free Consultation
        </button>
      )}

      {/* Main Content */}
      <main>
        <Hero onNavigate={scrollToSection} />
        <About />
        <Services />
        <Quiz />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;