import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ClientsSection } from './components/ClientsSection';
import { RulesAndProcessSection } from './components/RulesAndProcessSection';
import { TermsAndSupportSection } from './components/TermsAndSupportSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-neutral-50 text-slate-900">
        <Navbar onRequestQuote={scrollToContact} />
        <main className="flex-1">
          <HeroSection onRequestQuote={scrollToContact} />
          <ServicesSection onSelectService={handleSelectService} />
          <ClientsSection />
          <RulesAndProcessSection />
          <TermsAndSupportSection />
          <ContactSection preselectedService={selectedService} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
