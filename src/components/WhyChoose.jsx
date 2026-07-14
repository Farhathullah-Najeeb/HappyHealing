import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaBrain, FaUserEdit, FaHeart, FaAward, FaChild, FaLeaf, FaLaptop } from 'react-icons/fa';

export default function WhyChoose() {
  const items = [
    {
      title: 'Confidential & Safe',
      desc: 'Every session is conducted with complete confidentiality, professional privacy, and rigorous clinical ethics.',
      icon: <FaShieldAlt className="text-2xl text-sage" />
    },
    {
      title: 'Evidence-Based Care',
      desc: 'Therapy is guided by scientifically supported, peer-reviewed clinical psychological approaches and interventions.',
      icon: <FaBrain className="text-2xl text-sage" />
    },
    {
      title: 'Individualized Treatment',
      desc: 'Every therapy or remedial program is customized precisely to match your unique pace, needs, and progress goals.',
      icon: <FaUserEdit className="text-2xl text-sage" />
    },
    {
      title: 'Compassionate Support',
      desc: 'A warm, welcoming, and entirely non-judgmental ecosystem where you are heard, validated, and valued.',
      icon: <FaHeart className="text-2xl text-sage" />
    },
    {
      title: 'Professional Expertise',
      desc: 'Qualified psychological care backed by rigorous academic training, clinical experience, and ongoing education.',
      icon: <FaAward className="text-2xl text-sage" />
    },
    {
      title: 'Child-Friendly Interventions',
      desc: 'Specialized remedial methods and positive behavioral frameworks tailored specifically for children.',
      icon: <FaChild className="text-2xl text-sage" />
    },
    {
      title: 'Holistic Perspective',
      desc: 'Supporting and nurturing your emotional, cognitive, behavioral, and interpersonal well-being as a whole.',
      icon: <FaLeaf className="text-2xl text-sage" />
    },
    {
      title: 'Convenient Access',
      desc: 'Flexible scheduling with options for secure online counseling or structured in-person sessions.',
      icon: <FaLaptop className="text-2xl text-sage" />
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decors */}
      <div className="absolute top-10 right-10 text-sage/5 text-9xl pointer-events-none select-none">🌿</div>
      <div className="absolute bottom-10 left-10 text-sage/5 text-9xl pointer-events-none select-none">🌿</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm font-semibold tracking-widest uppercase">Why Us</span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-2 text-charcoal leading-tight">
            Why Choose Happy Healing?
          </h2>
          <p className="text-charcoal/70 mt-4 font-light text-base md:text-lg">
            Dedicated to providing the highest standards of mental health care with clinical expertise and absolute empathy.
          </p>
          <div className="w-16 h-1 bg-sage mx-auto mt-6" />
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-55px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              className="bg-warm-cream/35 border border-charcoal/5 p-8 rounded-3xl flex flex-col justify-between hover:bg-white hover:shadow-xl transition-all duration-300 group cursor-default"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-sage/10 flex items-center justify-center group-hover:bg-sage group-hover:text-white transition-colors duration-300">
                  <div className="group-hover:scale-110 transition-transform duration-300 group-hover:text-white">
                    {/* Re-colorize icon child dynamically if needed or just keep default class */}
                    {React.cloneElement(item.icon, { className: 'text-2xl text-sage group-hover:text-white transition-colors duration-300' })}
                  </div>
                </div>
                <h3 className="font-serif-heading text-lg font-bold text-charcoal transition-colors duration-300 group-hover:text-sage">
                  {item.title}
                </h3>
                <p className="text-charcoal/70 text-sm font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
