import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ServicesSection from './components/ServicesSection';
import PracticeAreasSection from './components/PracticeAreasSection';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import BlogsSection from './components/BlogsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

import { MessageCircle, Shield, Gavel, Scale, MessageSquareCode } from 'lucide-react';
import { BRAND_INFO } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Smooth scroll handler
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset scroll by header height (approx 80px)
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  // Scroll spy to update navigation active indicator
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'services', 'practice-areas', 'choose-us', 'blogs', 'testimonials', 'contact'];
      
      const scrollPosition = window.scrollY + 120; // offset

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#FCFAF6] text-slate-800 min-h-screen relative font-sans antialiased overflow-x-hidden selection:bg-[#b5945b]/10 selection:text-[#826639]">
      
      {/* Primary Sticky Header */}
      <Header
        onScrollToSection={handleScrollToSection}
        activeSection={activeSection}
      />

      {/* Main Blocks */}
      <main className="relative">
        <Hero onScrollToSection={handleScrollToSection} />
        
        <About />
        
        <ServicesSection />
        
        <PracticeAreasSection />
        
        <WhyChooseUs />
        
        <BlogsSection />
        
        <Testimonials />
        
        <ContactSection />
      </main>

      {/* Footer Block */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Highly Animated, Bouncingly Responsive Floating Sticky WhatsApp Anchor Button */}
      <div 
        id="whatsapp-floating-action"
        className="fixed bottom-6 right-6 z-50 flex flex-col items-end group"
      >
        {/* Soft floating welcome bubble */}
        <div className="bg-white text-[11px] font-sans font-medium text-slate-800 border border-slate-150 py-1.5 px-4 rounded-full shadow-lg mb-2.5 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 translate-y-1 block max-w-sm whitespace-nowrap bg-white/95">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Adv. Advisor Online</span>
          </span>
        </div>

        {/* Pulsing Backglow Ring */}
        <a
          href={BRAND_INFO.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct consultation on Whatsapp"
          className="relative w-14 h-14 bg-emerald-550 hover:bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none"
          style={{ backgroundColor: '#25D366' }}
        >
          {/* Pulsing ring outline */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping" />

          {/* Icon */}
          <MessageCircle className="w-7 h-7 text-white relative z-10 fill-white" style={{ stroke: '#25D366' }} />
        </a>
      </div>

    </div>
  );
}
