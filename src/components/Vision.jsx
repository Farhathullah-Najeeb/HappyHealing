import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaCompass, FaEye, FaHeart } from 'react-icons/fa';

export default function Vision() {
  const cards = [
    {
      icon: <FaCompass className="text-3xl text-coral animate-pulse duration-[3s]" />,
      title: 'Our Mission',
      desc: 'To deliver compassionate, scientific, and evidence-based mental health care. We strive to break the societal stigma surrounding counseling, rendering professional support accessible, practical, and healing for children, adolescents, adults, and families alike.',
    },
    {
      icon: <FaEye className="text-3xl text-coral" />,
      title: 'Our Vision',
      desc: 'To foster sustainable mental health. We envision a society where every individual has the coping skills, self-awareness, and psychological resilience to navigate life\'s challenges independently, enabling a fulfilling life beyond ongoing therapy.',
    },
    {
      icon: <FaHeart className="text-3xl text-coral" />,
      title: 'Our Core Values',
      desc: 'Built upon absolute confidentiality, clinical excellence, and non-judgmental empathy. We believe in collaborative growth, respecting each client\'s unique background, and supporting their natural agency to heal and transform.',
    },
  ];

  return (
    <section id="vision" className="bg-sage py-24 text-white relative overflow-hidden">
      {/* Decorative leaf watermarks */}
      <div className="absolute top-10 left-10 text-white/5 text-9xl pointer-events-none select-none">🌱</div>
      <div className="absolute bottom-10 right-10 text-white/5 text-9xl pointer-events-none select-none transform rotate-180">🌱</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md w-max mx-auto mb-4">
            <FaLeaf className="text-coral text-sm transform rotate-12" />
            <span className="text-xs uppercase tracking-widest font-semibold">Purpose & Values</span>
          </div>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-2">
            The Foundation of HappyHealing
          </h2>
          <div className="w-16 h-1 bg-coral mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: 'easeOut' }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm flex flex-col space-y-4 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                {card.icon}
              </div>
              <h3 className="font-serif-heading text-xl font-bold text-white">
                {card.title}
              </h3>
              <p className="text-white/80 text-sm font-light leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16 max-w-3xl mx-auto"
        >
          <p className="text-lg md:text-xl font-light italic leading-relaxed text-[#FAF8F4]/90 font-serif-heading">
            "At HappyHealing, we equip you with skills for lasting wellness — fostering a fulfilling life beyond ongoing therapy."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
