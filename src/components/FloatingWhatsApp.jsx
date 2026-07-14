import React, { useState, useEffect } from 'react';
import { FaWhatsapp, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const whatsappNum = '971505087991';

  useEffect(() => {
    // Show a small notification toast/bubble after 5 seconds to prompt user interaction
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleOpenWidget = () => {
    setIsOpen(!isOpen);
    setShowNotification(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-80 rounded-[28px] overflow-hidden bg-white shadow-2xl border border-charcoal/5 mb-4 flex flex-col"
          >
            {/* Header */}
            <div className="p-5 bg-sage text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-serif-heading font-bold text-sm text-white">
                  MK
                </div>
                <div>
                  <h4 className="font-serif-heading font-semibold text-sm leading-tight text-white">Mahira K.M.</h4>
                  <span className="text-[10px] text-white/80 font-light flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping" />
                    <span>Online • Consultation Desk</span>
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
                aria-label="Close chat"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-5 bg-[#EFEAE2] min-h-[110px] flex flex-col justify-end relative">
              <div className="absolute inset-0 opacity-[0.04] bg-repeat bg-contain pointer-events-none" style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }} />
              
              <div className="bg-white p-3.5 rounded-2xl rounded-tl-none shadow-md text-xs md:text-sm text-charcoal/80 max-w-[90%] relative z-10">
                <p className="font-light">
                  Hello! Welcome to Happy Healing. Please feel free to ask me anything about our counseling services or book an appointment.
                </p>
                <span className="block text-[9px] text-charcoal/40 text-right mt-1 font-semibold">10:00 AM - 12:00 AM IST</span>
              </div>
            </div>

            {/* Chat Action */}
            <div className="p-4 bg-white flex justify-center">
              <a
                href={`https://wa.me/${whatsappNum}?text=Hi%20Mahira%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-full flex items-center justify-center space-x-2 text-xs w-full shadow-md transition-colors"
              >
                <FaWhatsapp className="text-base" />
                <span>Start WhatsApp Chat</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Suggestion Notification */}
      <AnimatePresence>
        {showNotification && !isOpen && (
          <motion.button
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            onClick={handleOpenWidget}
            className="bg-white border border-charcoal/5 px-4 py-3 rounded-2xl shadow-xl mb-3 flex items-center space-x-3 text-left focus:outline-none cursor-pointer max-w-[260px] hover:border-sage/40 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center flex-shrink-0">
              <FaWhatsapp className="text-base" />
            </div>
            <div>
              <span className="block text-[11px] font-bold text-charcoal">Mahira K.M.</span>
              <span className="block text-[10px] text-charcoal/60 font-light truncate">Need support? Let's talk.</span>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowNotification(false);
              }}
              className="text-charcoal/30 hover:text-charcoal/60 p-1"
              aria-label="Dismiss notification"
            >
              <FaTimes className="text-[10px]" />
            </button>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Primary Floating Circle Button */}
      <button
        onClick={handleOpenWidget}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer z-50 focus:outline-none ${
          isOpen ? 'bg-charcoal text-white hover:bg-charcoal/90' : 'bg-green-500 text-white hover:bg-green-600'
        }`}
        aria-label="Toggle WhatsApp chat widget"
      >
        {isOpen ? (
          <FaTimes className="text-xl animate-spin duration-[0.5s]" style={{ animationIterationCount: 1 }} />
        ) : (
          <div className="relative">
            <FaWhatsapp className="text-2xl" />
            {!isOpen && (
              <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-ping" />
            )}
          </div>
        )}
      </button>
    </div>
  );
}
