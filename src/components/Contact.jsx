import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhone, FaEnvelope, FaInstagram, FaWhatsapp, FaClock, FaMapMarkerAlt, FaSpinner, FaCheckCircle } from 'react-icons/fa';

export default function Contact() {
  const [inquiryData, setInquiryData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [inquiryErrors, setInquiryErrors] = useState({});
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const phoneNum = '+971505087881';
  const whatsappNum = '971505087991';
  const emailAddr = 'happyhealing03@gmail.com';
  const instagramUrl = 'https://www.instagram.com/happy_healing____';

  const contactOptions = [
    {
      icon: <FaPhone className="text-lg" />,
      title: 'Call Us',
      value: phoneNum,
      href: `tel:${phoneNum}`,
      desc: 'Speak directly to schedule your session.'
    },
    {
      icon: <FaWhatsapp className="text-lg" />,
      title: 'WhatsApp Chat',
      value: `+971 505087991`,
      href: `https://wa.me/${whatsappNum}`,
      desc: 'Message directly for appointments.'
    },
    {
      icon: <FaEnvelope className="text-lg" />,
      title: 'Email Address',
      value: emailAddr,
      href: `mailto:${emailAddr}`,
      desc: 'Send clinical inquiries anytime.'
    },
    {
      icon: <FaInstagram className="text-lg" />,
      title: 'Instagram Feed',
      value: '@happy_healing____',
      href: instagramUrl,
      desc: 'Follow us for mental health tips.'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInquiryData((prev) => ({ ...prev, [name]: value }));
    if (inquiryErrors[name]) {
      setInquiryErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const tempErrors = {};
    if (!inquiryData.name.trim()) tempErrors.name = 'Name is required';
    if (!inquiryData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(inquiryData.email)) {
      tempErrors.email = 'Please enter a valid email';
    }
    if (!inquiryData.message.trim()) tempErrors.message = 'Message is required';

    if (Object.keys(tempErrors).length > 0) {
      setInquiryErrors(tempErrors);
      return;
    }

    setInquirySubmitting(true);
    
    const text = `Hi Mahira K.M., I have sent a secure inquiry via your website:\n\n*Name:* ${inquiryData.name}\n*Email:* ${inquiryData.email}\n\n*Inquiry:* ${inquiryData.message}`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodedText}`;

    setTimeout(() => {
      setInquirySubmitting(false);
      setInquirySubmitted(true);
      window.open(whatsappUrl, '_blank');
      setInquiryData({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-warm-cream relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-sage/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm font-semibold tracking-widest uppercase">Location & Reach</span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-2 text-charcoal leading-tight">
            Contact Happy Healing
          </h2>
          <div className="w-16 h-1 bg-sage mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          {/* Left Side: Contact Cards & Hours */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Grid of contact options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactOptions.map((opt, idx) => (
                <a
                  key={idx}
                  href={opt.href}
                  target={opt.href.startsWith('http') ? '_blank' : undefined}
                  rel={opt.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="bg-white p-6 rounded-3xl border border-charcoal/5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-sage/10 text-sage flex items-center justify-center group-hover:bg-sage group-hover:text-white transition-colors duration-300">
                      {opt.icon}
                    </div>
                    <h3 className="font-bold text-sm uppercase tracking-wider text-charcoal/80 group-hover:text-sage transition-colors duration-300">
                      {opt.title}
                    </h3>
                    <span className="block text-sm font-semibold text-charcoal break-words">
                      {opt.value}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/55 font-light mt-3">
                    {opt.desc}
                  </p>
                </a>
              ))}
            </div>

            {/* Operating Hours card */}
            <div className="bg-[#2D4E46] text-[#E7EEEB] p-8 rounded-[32px] shadow-md space-y-4">
              <h3 className="font-serif-heading text-xl font-bold flex items-center space-x-2">
                <FaClock className="text-coral" />
                <span>Clinic Operating Hours</span>
              </h3>
              <div className="h-0.5 bg-white/10 w-12" />
              <div className="space-y-2 text-sm font-light leading-relaxed text-[#FAF8F4]/80">
                <p className="flex justify-between">
                  <span className="font-semibold text-white">Monday - Sunday:</span>
                  <span>10:00 AM - 12:00 AM IST</span>
                </p>
                <p className="text-[11px] opacity-70 italic mt-2">
                  * Prior booking is mandatory for all therapy, remedial, and consultation sessions.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Inquiry Form & Map */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col space-y-6"
          >
            {/* Quick Inquiry Form */}
            <div className="bg-white p-6 md:p-8 rounded-[32px] shadow-md border border-charcoal/5 flex-grow flex flex-col justify-between">
              <h3 className="font-serif-heading text-lg font-bold text-charcoal border-b border-charcoal/5 pb-3 mb-4">
                Secure Client Inquiry Form
              </h3>
              
              <AnimatePresence mode="wait">
                {!inquirySubmitted ? (
                  <motion.form
                    key="inquiry-form"
                    onSubmit={handleInquirySubmit}
                    className="space-y-4 flex-grow flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/50">Name</label>
                        <input
                          type="text"
                          name="name"
                          value={inquiryData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-charcoal/10 text-sm focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage"
                          placeholder="Your Name"
                        />
                        {inquiryErrors.name && <span className="text-[10px] text-red-500">{inquiryErrors.name}</span>}
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/50">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={inquiryData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-charcoal/10 text-sm focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage"
                          placeholder="your.email@example.com"
                        />
                        {inquiryErrors.email && <span className="text-[10px] text-red-500">{inquiryErrors.email}</span>}
                      </div>

                      {/* Message */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/50">Message</label>
                        <textarea
                          name="message"
                          rows="3"
                          value={inquiryData.message}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-charcoal/10 text-sm focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage resize-none"
                          placeholder="How can we support you?"
                        />
                        {inquiryErrors.message && <span className="text-[10px] text-red-500">{inquiryErrors.message}</span>}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={inquirySubmitting}
                      className="w-full mt-4 bg-sage text-white font-bold py-3 rounded-xl transition-all duration-300 shadow hover:shadow-md flex items-center justify-center space-x-2 text-xs uppercase tracking-wider disabled:bg-sage/60 cursor-pointer"
                    >
                      {inquirySubmitting ? (
                        <>
                          <FaSpinner className="animate-spin text-sm" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <span>Send Secure Message</span>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="inquiry-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-4 flex-grow flex flex-col justify-center items-center"
                  >
                    <FaCheckCircle className="text-4xl text-sage" />
                    <div>
                      <h4 className="font-serif-heading font-bold text-charcoal text-base">Message Received</h4>
                      <p className="text-xs text-charcoal/60 font-light max-w-xs mt-1 leading-relaxed">
                        Thank you for reaching out. We have securely received your inquiry and will respond within 24 hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setInquirySubmitted(false)}
                      className="bg-sage/10 text-sage hover:bg-sage hover:text-white px-5 py-2 rounded-full text-xs font-semibold transition-colors"
                    >
                      New Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Google Maps Styled Integration */}
            <div className="bg-[#E7EEEB] border border-charcoal/5 p-4 rounded-[32px] shadow-sm flex flex-col justify-between overflow-hidden min-h-[160px] relative select-none">
              {/* Map background mockup */}
              <div className="absolute inset-0 bg-[#E3EBE7] flex items-center justify-center z-10">
                <div className="text-center space-y-2 p-4">
                  <div className="w-8 h-8 rounded-full bg-coral flex items-center justify-center text-white mx-auto shadow-md animate-bounce">
                    <FaMapMarkerAlt />
                  </div>
                  <h4 className="font-serif-heading text-sm font-bold text-charcoal">Happy Healing Clinic</h4>
                  <p className="text-[10px] text-charcoal/60 max-w-xs leading-relaxed">
                    Online Sessions Worldwide & In-Person Counseling Care (UAE / UAE Time & IST Available)
                  </p>
                </div>
              </div>
              
              {/* Top border decor */}
              <div className="relative z-20 flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-charcoal/40">
                <span>Map Location</span>
                <span className="text-sage">Active Ecosystem</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
