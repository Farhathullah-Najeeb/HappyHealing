import React from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaHeart, FaUsers, FaChild, FaGraduationCap, FaHandsHelping, FaArrowRight } from 'react-icons/fa';

export default function Services() {
  const serviceList = [
    {
      title: 'Individual Counseling',
      desc: 'Personalized support focusing on emotional well-being, managing anxiety and depression, reducing stress, building self-esteem, navigating grief, resolving adjustment issues, and fostering personal growth.',
      icon: <FaUser className="text-xl text-sage" />,
      tagline: 'Emotional Well-Being & Growth'
    },
    {
      title: 'Couple Counseling',
      desc: 'Assistance for partners facing communication problems, recurring relationship conflicts, trust issues, and conflict resolution, as well as premarital counseling for a solid future foundation.',
      icon: <FaUsers className="text-xl text-sage" />,
      tagline: 'Conflict Resolution & Premarital Guidance'
    },
    {
      title: 'Marital Counseling',
      desc: 'Dedicated therapy to strengthen marital relationships, deepen emotional connections, enhance conflict management patterns, and cultivate healthy communication habits.',
      icon: <FaHeart className="text-xl text-sage" />,
      tagline: 'Relationship Strengthening & Connection'
    },
    {
      title: 'Family Therapy',
      desc: 'Collaborative guidance addressing family conflicts, parent-child relationship issues, mutual emotional support, and healthy interpersonal family communication protocols.',
      icon: <FaHandsHelping className="text-xl text-sage" />,
      tagline: 'Strengthening Family Bonds'
    },
    {
      title: 'Child & Adolescent Counseling',
      desc: 'Compassionate support tailored for youth, helping navigate behavioral concerns, emotional regulation milestones, academic stress, developmental social skills, and confidence building.',
      icon: <FaChild className="text-xl text-sage" />,
      tagline: 'Academic Stress & Social Confidence'
    },
    {
      title: 'Learning Support',
      desc: 'Specialized Remedial Therapy, Learning Disability Management, and Academic skill development. We provide diagnostic parent guidance and targeted support for Dyslexia, Dyscalculia, and other learning difficulties.',
      icon: <FaGraduationCap className="text-xl text-sage" />,
      tagline: 'Dyslexia, Dyscalculia & LD Management'
    }
  ];

  const handleScrollToBooking = () => {
    const targetElement = document.querySelector('#book-appointment');
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background Calming Decor */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-sage/5 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-coral/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-sage text-sm font-semibold tracking-widest uppercase">Our Offerings</span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-2 text-charcoal leading-tight">
            Our Services
          </h2>
          <p className="text-charcoal/70 mt-4 font-light text-base md:text-lg">
            Empathetic, evidence-based psychological counseling and structured learning support designed to meet your needs.
          </p>
          <div className="w-16 h-1 bg-sage mx-auto mt-6" />
        </div>

        {/* Services Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -8 }}
              className="bg-warm-cream/35 border border-charcoal/5 p-8 rounded-[32px] hover:bg-white hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group min-h-[300px]"
            >
              <div className="space-y-4">
                {/* Icon row */}
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-2xl bg-sage/10 flex items-center justify-center group-hover:bg-sage group-hover:text-white transition-colors duration-300">
                    <div className="group-hover:scale-110 transition-transform duration-300">
                      {React.cloneElement(service.icon, { className: 'text-xl text-sage group-hover:text-white transition-colors duration-300' })}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal/40 group-hover:text-sage transition-colors duration-300">
                    {service.tagline}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-serif-heading text-xl font-bold text-charcoal transition-colors duration-300 group-hover:text-sage">
                  {service.title}
                </h3>
                <p className="text-charcoal/70 text-sm font-light leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Action Link */}
              <div className="pt-6 border-t border-charcoal/5 mt-6">
                <button
                  onClick={handleScrollToBooking}
                  className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-coral hover:text-sage transition-colors duration-300 focus:outline-none"
                >
                  <span>Book Consultation</span>
                  <FaArrowRight className="text-[10px] transform group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
