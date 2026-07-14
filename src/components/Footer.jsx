import React from 'react';
import { FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/logo.png';

export default function Footer({ onOpenPrivacy, onOpenTerms }) {
  const whatsappNum = '971505087991';
  const emailAddr = 'happyhealing03@gmail.com';
  const instagramUrl = 'https://www.instagram.com/happy_healing____';

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const targetElement = document.querySelector(id);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-charcoal text-[#A8A7B3] py-16 border-t border-white/5 relative z-30">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Brand Block */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center space-x-3 text-white">
            <img src={logo} alt="Happy Healing Logo" className="w-8 h-8 object-contain" />
            <span className="font-serif-heading font-bold text-xl tracking-wider">Happy Healing</span>
          </div>
          <p className="text-xs font-light leading-relaxed max-w-sm text-[#878694]">
            Compassionate, evidence-based psychological care and structured remedial learning support for individuals, couples, families, and parents.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="hover:text-white transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleScrollTo(e, '#about')} className="hover:text-white transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-white transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#faq" onClick={(e) => handleScrollTo(e, '#faq')} className="hover:text-white transition-colors">
                FAQ
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleScrollTo(e, '#contact')} className="hover:text-white transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social / Contact Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">Connect</h4>
          <div className="flex items-center space-x-4">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 text-[#A8A7B3] hover:text-white hover:bg-white/10 flex items-center justify-center transition-all duration-300"
              aria-label="Instagram"
            >
              <FaInstagram className="text-base" />
            </a>
            <a
              href={`https://wa.me/${whatsappNum}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 text-[#A8A7B3] hover:text-white hover:bg-white/10 flex items-center justify-center transition-all duration-300"
              aria-label="WhatsApp"
            >
              <FaWhatsapp className="text-base" />
            </a>
            <a
              href={`mailto:${emailAddr}`}
              className="w-8 h-8 rounded-full bg-white/5 text-[#A8A7B3] hover:text-white hover:bg-white/10 flex items-center justify-center transition-all duration-300"
              aria-label="Email"
            >
              <FaEnvelope className="text-sm" />
            </a>
          </div>
        </div>

        {/* Legal Links */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">Legal</h4>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <button 
                onClick={onOpenPrivacy}
                className="hover:text-white transition-colors bg-transparent border-none p-0 cursor-pointer text-left"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button 
                onClick={onOpenTerms}
                className="hover:text-white transition-colors bg-transparent border-none p-0 cursor-pointer text-left"
              >
                Terms & Conditions
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Lower Copyright Area */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#71707E] space-y-4 sm:space-y-0">
        <p>© {new Date().getFullYear()} Happy Healing. All Rights Reserved.</p>
        <p>Designed with Care for Sustainable Mental Health.</p>
      </div>
    </footer>
  );
}
