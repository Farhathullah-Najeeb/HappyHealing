import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBrain, FaBookReader } from 'react-icons/fa';

export default function Approaches() {
  const [activeTab, setActiveTab] = useState('counseling');

  const counselingApproaches = [
    {
      title: 'Cognitive Behavioral Therapy (CBT)',
      desc: 'Identifying and reframing negative thought patterns to influence emotions and behavior positively.',
      icon: '🧠'
    },
    {
      title: 'Rational Emotive Behavior Therapy (REBT)',
      desc: 'Helping clients resolve emotional and behavioral problems by challenging irrational beliefs.',
      icon: '💡'
    },
    {
      title: 'Individual Therapy',
      desc: 'One-on-one sessions customized to address personal challenges, anxiety, depression, and stress.',
      icon: '👤'
    },
    {
      title: 'Couple Therapy',
      desc: 'Improving communication, rebuilding trust, and resolving conflicts between partners.',
      icon: '👥'
    },
    {
      title: 'Family Therapy',
      desc: 'Strengthening interpersonal dynamics, parent-child connections, and communication.',
      icon: '🏡'
    },
    {
      title: 'Psychoeducation',
      desc: 'Providing information and education about mental health conditions and coping strategies.',
      icon: '📚'
    },
    {
      title: 'Behavioral Interventions',
      desc: 'Implementing action-oriented strategies to modify maladaptive behaviors and build resilience.',
      icon: '⚡'
    }
  ];

  const learningApproaches = [
    {
      title: 'Individualized Educational Intervention',
      desc: 'Tailoring academic support programs to match each child\'s specific learning profile and pace.',
      icon: '🎯'
    },
    {
      title: 'Skill-Based Learning',
      desc: 'Developing core cognitive, spelling, phonics, and calculation strategies step-by-step.',
      icon: '🛠️'
    },
    {
      title: 'Multisensory Teaching Techniques',
      desc: 'Engaging visual, auditory, kinesthetic, and tactile pathways to reinforce learning concepts.',
      icon: '🖐️'
    },
    {
      title: 'Reading, Writing & Math Intervention',
      desc: 'Specialized remedial techniques targeting Dyslexia (reading), Dysgraphia (writing), and Dyscalculia (math).',
      icon: '✏️'
    },
    {
      title: 'Parent Training & Home Strategies',
      desc: 'Equipping parents with practical methods and routines to continue supporting their child\'s growth at home.',
      icon: '❤️'
    },
    {
      title: 'School Collaboration',
      desc: 'Liaising with teachers and school counselors to align educational strategies and accommodations.',
      icon: '🏫'
    },
    {
      title: 'Progress Monitoring',
      desc: 'Conducting continuous checks and adjustments to track development and celebrate milestones.',
      icon: '📈'
    }
  ];

  return (
    <section id="approaches" className="py-24 bg-white relative overflow-hidden">
      {/* Background Calming Blob */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-sage/5 rounded-l-full filter blur-3xl -z-10" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-coral/5 rounded-r-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm font-semibold tracking-widest uppercase">Methodology</span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-2 text-charcoal leading-tight">
            Therapeutic Approaches
          </h2>
          <p className="text-charcoal/70 mt-4 font-light text-base md:text-lg">
            Evidence-based psychological interventions and remedial methods to guide your healing and development.
          </p>
          <div className="w-16 h-1 bg-sage mx-auto mt-6" />
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-12">
          <div className="bg-warm-cream p-1.5 rounded-full border border-charcoal/5 shadow-inner flex space-x-2 relative">
            <button
              onClick={() => setActiveTab('counseling')}
              className={`relative flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-medium tracking-wide uppercase transition-all duration-300 z-10 ${
                activeTab === 'counseling' ? 'text-white' : 'text-charcoal/60 hover:text-sage'
              }`}
            >
              <FaBrain className="text-base" />
              <span>Counseling Approaches</span>
              {activeTab === 'counseling' && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-sage rounded-full -z-10 shadow-md"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab('learning')}
              className={`relative flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-medium tracking-wide uppercase transition-all duration-300 z-10 ${
                activeTab === 'learning' ? 'text-white' : 'text-charcoal/60 hover:text-sage'
              }`}
            >
              <FaBookReader className="text-base" />
              <span>Learning Support Approaches</span>
              {activeTab === 'learning' && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-sage rounded-full -z-10 shadow-md"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          </div>
        </div>

        {/* Approaches Grid Content */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'counseling' ? (
              <motion.div
                key="counseling"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {counselingApproaches.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -6, boxShadow: '0 12px 30px rgba(0,0,0,0.06)' }}
                    className="bg-warm-cream/35 border border-charcoal/5 p-8 rounded-3xl relative overflow-hidden group hover:bg-white transition-all duration-300"
                  >
                    <div className="text-4xl mb-4 p-3 bg-white w-max rounded-2xl shadow-sm border border-charcoal/5 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <h3 className="font-serif-heading text-lg font-bold text-charcoal mb-2 group-hover:text-sage transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-charcoal/70 text-sm font-light leading-relaxed">
                      {item.desc}
                    </p>
                    <div className="absolute top-4 right-4 text-sage/10 text-6xl select-none pointer-events-none group-hover:text-sage/20 transition-colors duration-300 font-bold">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="learning"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {learningApproaches.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -6, boxShadow: '0 12px 30px rgba(0,0,0,0.06)' }}
                    className="bg-warm-cream/35 border border-charcoal/5 p-8 rounded-3xl relative overflow-hidden group hover:bg-white transition-all duration-300"
                  >
                    <div className="text-4xl mb-4 p-3 bg-white w-max rounded-2xl shadow-sm border border-charcoal/5 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <h3 className="font-serif-heading text-lg font-bold text-charcoal mb-2 group-hover:text-sage transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-charcoal/70 text-sm font-light leading-relaxed">
                      {item.desc}
                    </p>
                    <div className="absolute top-4 right-4 text-sage/10 text-6xl select-none pointer-events-none group-hover:text-sage/20 transition-colors duration-300 font-bold">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
