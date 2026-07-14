import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaWhatsapp, FaInstagram, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/logo.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const phoneNum = '+971505087881';
  const whatsappNum = '971505087991';
  const emailAddr = 'happyhealing03@gmail.com';
  const instagramUrl = 'https://www.instagram.com/happy_healing____';

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Therapy Approaches', href: '#approaches' },
    { name: 'Learning Support', href: '#learning-support' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Toggle navbar background
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Calculate scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      } else {
        setScrollProgress(0);
      }

      // Track active section
      const sections = ['home', 'about', 'services', 'approaches', 'learning-support', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 180; // Offset for top bar & sticky nav

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = scrolled ? 80 : 120; // height of the navbar +/- topbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Top Contact Bar */}
      <div className="bg-[#2D4E46] text-[#E7EEEB] text-xs py-2 px-6 flex justify-between items-center transition-all duration-300">
        {/* Working Hours */}
        <span className="font-light tracking-wide hidden sm:inline">
          🕒 Mon - Sun (10:00 AM - 12:00 AM IST)
        </span>
        {/* Social / Contact Icons */}
        <div className="flex items-center space-x-5 ml-auto">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-coral transition-colors flex items-center space-x-1"
            aria-label="Happy Healing Instagram"
          >
            <FaInstagram className="text-sm" />
            <span className="hidden md:inline">Instagram</span>
          </a>
          <a
            href={`https://wa.me/${whatsappNum}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-coral transition-colors flex items-center space-x-1"
            aria-label="Happy Healing WhatsApp"
          >
            <FaWhatsapp className="text-sm" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>
          <a
            href={`tel:${phoneNum}`}
            className="hover:text-coral transition-colors flex items-center space-x-1"
            aria-label="Happy Healing Phone"
          >
            <FaPhoneAlt className="text-[10px]" />
            <span>Call</span>
          </a>
          <a
            href={`mailto:${emailAddr}`}
            className="hover:text-coral transition-colors flex items-center space-x-1"
            aria-label="Happy Healing Email"
          >
            <FaEnvelope className="text-[10px]" />
            <span>Email</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`w-full transition-all duration-500 ease-in-out ${
          scrolled
            ? 'bg-warm-cream/95 backdrop-blur-md shadow-md py-3'
            : 'bg-warm-cream/80 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center space-x-3 text-sage hover:opacity-90 transition-all duration-300"
          >
            <img src={logo} alt="Happy Healing Logo" className="w-10 h-10 object-contain" />
            <span className="font-serif-heading text-2xl font-bold tracking-wide">
              Happy Healing
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6">
            <ul className="flex items-center space-x-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-xs font-semibold tracking-wide uppercase transition-all duration-300 relative py-1 ${
                      activeSection === link.href.substring(1)
                        ? 'text-sage font-bold'
                        : 'text-charcoal/70 hover:text-sage'
                    }`}
                  >
                    {link.name}
                    {activeSection === link.href.substring(1) && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-sage transform scale-x-100 transition-transform duration-300" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Highlighted Booking Button */}
            <a
              href="#book-appointment"
              onClick={(e) => handleLinkClick(e, '#book-appointment')}
              className="bg-[#E8836A] hover:bg-[#d8755c] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg flex items-center space-x-2 hover:-translate-y-0.5"
            >
              <span>Book Appointment</span>
            </a>
          </div>

          {/* Mobile Toggle Button */}
          <div className="lg:hidden flex items-center space-x-3">
            <a
              href={`https://wa.me/${whatsappNum}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white p-2.5 rounded-full shadow-md"
              aria-label="WhatsApp Us"
            >
              <FaWhatsapp className="text-base" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-charcoal focus:outline-none p-2"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-warm-cream/98 backdrop-blur-md z-40 transition-transform duration-500 ease-in-out transform ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          } lg:hidden border-t border-charcoal/5`}
        >
          <div className="flex justify-between items-center p-6 border-b border-charcoal/5">
            <div className="flex items-center space-x-3 text-sage">
              <img src={logo} alt="Happy Healing Logo" className="w-8 h-8 object-contain" />
              <span className="font-serif-heading text-xl font-bold">Happy Healing</span>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="text-charcoal p-2">
              <FaTimes className="text-xl" />
            </button>
          </div>
          
          <ul className="flex flex-col items-center justify-center h-[calc(100vh-200px)] space-y-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-lg font-serif-heading font-medium tracking-wide transition-colors ${
                    activeSection === link.href.substring(1)
                      ? 'text-sage border-b-2 border-sage font-bold'
                      : 'text-charcoal hover:text-sage'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="#book-appointment"
                onClick={(e) => handleLinkClick(e, '#book-appointment')}
                className="bg-[#E8836A] text-white font-bold uppercase tracking-wider px-8 py-3 rounded-full flex items-center space-x-2 shadow-lg text-sm"
              >
                <span>Book Appointment</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Scroll Reading Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-charcoal/5">
          <div 
            className="h-full bg-gradient-to-r from-sage to-coral transition-all duration-100 ease-out" 
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </nav>
    </header>
  );
}
