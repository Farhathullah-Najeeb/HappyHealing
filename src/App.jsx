import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Approaches from './components/Approaches';
import LearningSupport from './components/LearningSupport';
import WhyChoose from './components/WhyChoose';
import HowItWorks from './components/HowItWorks';
import BookAppointment from './components/BookAppointment';
import FAQ from './components/FAQ';
import Instagram from './components/Instagram';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LegalModals from './components/LegalModals';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollToTop from './components/ScrollToTop';
import Testimonials from './components/Testimonials';

export default function App() {
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState('privacy');

  useEffect(() => {
    console.log("Happy Healing Website loaded successfully.");
  }, []);

  const openPrivacy = () => {
    setLegalModalType('privacy');
    setLegalModalOpen(true);
  };

  const openTerms = () => {
    setLegalModalType('terms');
    setLegalModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-warm-cream selection:bg-sage/20 selection:text-sage overflow-hidden">
      {/* Header & Sticky Navigation */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Services Section */}
        <Services />

        {/* Therapy Approaches Section */}
        <Approaches />

        {/* Dedicated Learning Support Section */}
        <LearningSupport />

        {/* Why Choose Section */}
        <WhyChoose />

        {/* How It Works Section */}
        <HowItWorks />

        {/* Book Appointment Section */}
        <BookAppointment />

        {/* Testimonials Section */}
        <Testimonials />

        {/* FAQ Section */}
        <FAQ />

        {/* Instagram Feed Mockup Section */}
        <Instagram />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer with modal triggers */}
      <Footer onOpenPrivacy={openPrivacy} onOpenTerms={openTerms} />

      {/* Reusable Legal Modals */}
      <LegalModals 
        isOpen={legalModalOpen} 
        type={legalModalType} 
        onClose={() => setLegalModalOpen(false)} 
      />

      {/* Floating WhatsApp Widget */}
      <FloatingWhatsApp />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
}
