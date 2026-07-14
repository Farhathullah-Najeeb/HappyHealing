import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarPlus, FaClipboardList, FaFileSignature, FaUserFriends, FaHistory } from 'react-icons/fa';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Book Appointment',
      desc: 'Schedule your consultation easily via our booking form, WhatsApp chat, or direct call.',
      icon: <FaCalendarPlus className="text-xl" />
    },
    {
      num: '02',
      title: 'Initial Assessment',
      desc: 'Our first session focuses on understanding your goals, challenges, and concerns.',
      icon: <FaClipboardList className="text-xl" />
    },
    {
      num: '03',
      title: 'Personalized Plan',
      desc: 'We map out a structured counseling or remedial strategy tailored specifically for you.',
      icon: <FaFileSignature className="text-xl" />
    },
    {
      num: '04',
      title: 'Therapy Sessions',
      desc: 'Attend regular, confidential 1-on-1 sessions built on evidence-based methodologies.',
      icon: <FaUserFriends className="text-xl" />
    },
    {
      num: '05',
      title: 'Progress Review',
      desc: 'Ongoing feedback, milestone reviews, and continued support for lasting independence.',
      icon: <FaHistory className="text-xl" />
    }
  ];

  return (
    <section className="py-24 bg-warm-cream relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sage/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[#DD7B5C] text-sm font-semibold tracking-widest uppercase bg-[#DD7B5C]/10 px-4 py-1.5 rounded-full inline-block">
            Therapeutic Journey
          </span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-4 text-[#2F4A3E] leading-tight">
            How Therapy Works
          </h2>
          <p className="text-[#2F4A3E]/70 mt-4 font-light text-base md:text-lg">
            A collaborative, milestone-driven workflow designed to make your mental health path smooth and empowering.
          </p>
          <div className="w-16 h-1 bg-[#DD7B5C] mx-auto mt-6" />
        </div>

        {/* Workflow Line / Step Nodes */}
        <div className="relative">
          {/* Desktop connecting line */}
          <div className="hidden lg:block absolute top-[52px] left-1/10 right-1/10 h-[2px] bg-sage/20 -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Node bubble */}
                <div className="w-24 h-24 rounded-full bg-white border-2 border-sage/20 text-[#2F4A3E] flex items-center justify-center relative shadow-lg group-hover:border-coral group-hover:text-coral transition-colors duration-500 mb-6 bg-gradient-to-br from-white to-[#F9F7F3]">
                  {step.icon}
                  {/* Step badge */}
                  <span className="absolute -top-2 -right-2 bg-coral text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center shadow-md">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-serif-heading text-lg font-bold text-[#2F4A3E] mb-2 group-hover:text-coral transition-colors duration-300">
                  {step.title}
                </h3>
                
                <p className="text-[#2F4A3E]/70 text-xs md:text-sm font-light leading-relaxed max-w-[200px] mx-auto">
                  {step.desc}
                </p>

                {/* Mobile arrows (displayed between items) */}
                {idx < steps.length - 1 && (
                  <div className="lg:hidden mt-8 text-2xl text-coral animate-bounce">
                    ↓
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
