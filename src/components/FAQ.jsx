import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'What happens during the first session?',
      answer: 'The initial consultation is a collaborative intake session. We discuss your current challenges, history, goals, and symptoms. It is a supportive, safe space for you to get comfortable with the therapist and for us to formulate a personalized roadmap for your therapeutic journey.'
    },
    {
      question: 'How long is each session?',
      answer: 'Standard individual counseling and parent guidance sessions last 50 minutes. Family therapy and couples counseling sessions typically run for 75 to 90 minutes. Remedial learning sessions are usually 45-50 minutes long.'
    },
    {
      question: 'Are online sessions available?',
      answer: 'Yes! We offer both secure online (virtual video conference) and in-person counseling sessions. Online therapy is highly convenient and clinically proven to be as effective as traditional in-person settings.'
    },
    {
      question: 'Is therapy confidential?',
      answer: 'Absolutely. Client privacy is the cornerstone of clinical psychology. All information shared, intake forms, diagnostic reports, and therapist notes are kept strictly confidential in accordance with professional ethical codes and laws.'
    },
    {
      question: 'How many sessions will I need?',
      answer: 'The number of sessions depends on your unique concerns, goals, and progress. Simple adjustment challenges might resolve in 6-8 sessions, while deep-seated emotional struggles, relationship patterns, or learning difficulties may benefit from ongoing support over several months.'
    },
    {
      question: 'Can parents attend children’s sessions?',
      answer: 'Yes, parent involvement is vital. While child sessions are conducted 1-on-1 to build comfort, we schedule regular parent feedback sessions every 2-3 weeks to discuss progress, outline home-based strategies, and coordinate plans.'
    },
    {
      question: 'Do you provide reports?',
      answer: 'Yes, we provide formal behavioral observation and learning progress reports for children undergoing remedial therapy or learning disability management. These can be shared with schools or medical practitioners upon your written consent.'
    },
    {
      question: 'How do I know if therapy is right for me?',
      answer: 'If you are experiencing persistent stress, difficulty managing emotions, recurring conflict in your relationships, academic struggles, or simply want to understand yourself better, therapy can provide the objective, professional support you need.'
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'We accept secure digital payments including online bank transfers, UPI apps, and digital wallets. Payment details will be shared upon booking your appointment, and must be completed to confirm your reserved slot.'
    },
    {
      question: 'How can I cancel or reschedule my appointment?',
      answer: 'You can cancel or reschedule by messaging us on WhatsApp or calling our clinical desk at least 24 hours in advance of your scheduled slot. Late cancellations (under 24 hours notice) or missed sessions may incur a fee.'
    }
  ];

  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-warm-cream rounded-tl-full -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm font-semibold tracking-widest uppercase">Support Center</span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-2 text-charcoal leading-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-sage mx-auto mt-6" />
        </div>

        <div className="max-w-5xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`border rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? 'border-sage/40 bg-warm-cream/30 shadow-md'
                    : 'border-charcoal/5 bg-white hover:border-sage/20 hover:shadow-sm'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif-heading font-semibold text-charcoal text-base md:text-lg pr-4">
                    {faq.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full bg-sage/5 text-sage flex items-center justify-center transition-transform duration-300 ${
                      isOpen ? 'transform rotate-180 bg-sage text-white' : ''
                    }`}
                  >
                    <FaChevronDown className="text-xs" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-sm md:text-base text-charcoal/70 leading-relaxed font-light border-t border-charcoal/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
