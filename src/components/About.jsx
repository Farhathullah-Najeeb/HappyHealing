import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward, FaTimes, FaBriefcase, FaChevronRight } from 'react-icons/fa';
import therapistPhoto from '../assets/therapist.jpg';

export default function About() {
  const [modalOpen, setModalOpen] = useState(false);

  const credentials = {
    education: [
      "Master's Degree in Psychology (MSc. Psychology)",
      "Diploma in Management of Learning Disability"
    ],
    experience: [
      "Over 2 years of clinical psychological counseling experience",
      "Over 4 years of active counseling practice supporting diverse backgrounds"
    ],
    expertise: [
      "Individual Emotional Counseling (Anxiety, Stress, Self-Esteem)",
      "Remedial Intervention for Dyslexia, Dyscalculia & Learning Difficulties",
      "Applied Behavior Analysis & Cognitive Behavior Modification",
      "Relationship, Couples & Systemic Family Conflict Resolution"
    ]
  };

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
    <section id="about" className="py-24 bg-warm-cream relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-sage/5 rounded-r-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sage text-sm font-semibold tracking-widest uppercase">Professional Profile</span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-2 text-charcoal leading-tight">
            About the Therapist
          </h2>
          <div className="w-16 h-1 bg-sage mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center max-w-6xl mx-auto">
          {/* Left Column: Photograph */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative group">
              {/* Outer decorative frame */}
              <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-tr from-sage to-coral opacity-20 blur-sm group-hover:opacity-30 transition-opacity duration-500" />
              
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-[32px] overflow-hidden border-4 border-white shadow-2xl flex items-center justify-center">
                <img 
                  src={therapistPhoto} 
                  alt="Mahira K.M. — Consulting Psychologist" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Biography & Intro */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <span className="text-coral text-xs font-bold uppercase tracking-wider bg-coral/10 px-3.5 py-1 rounded-full border border-coral/20 inline-block">
              Mahira K.M. • Consulting Psychologist
            </span>
            
            <h3 className="font-serif-heading text-2xl md:text-3xl font-bold text-charcoal leading-snug">
              Hello, I’m Mahira K.M.
            </h3>
            
            <p className="text-charcoal/80 text-sm md:text-base leading-relaxed font-light">
              I am a Consulting Psychologist dedicated to helping individuals, couples, families, and children navigate emotional and psychological challenges with compassion, professionalism, and evidence-based care.
            </p>
            
            <p className="text-charcoal/80 text-sm md:text-base leading-relaxed font-light">
              I hold a Master’s Degree in Psychology along with a Diploma in Management of Learning Disability. With over two years of clinical experience and more than four years of counseling practice, I have had the privilege of supporting people from diverse backgrounds through their healing journey.
            </p>

            <p className="text-charcoal/80 text-sm md:text-base leading-relaxed font-light">
              At Happy Healing, I believe that every individual deserves a safe, confidential, and non-judgmental space where they can be heard, understood, and empowered. My approach is collaborative, focusing not only on symptom relief but also on helping clients build resilience, develop healthier coping strategies, and create meaningful, lasting change.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => setModalOpen(true)}
                className="bg-sage hover:bg-sage/90 text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg flex items-center space-x-2 text-sm"
              >
                <span>Learn More</span>
                <FaChevronRight className="text-xs" />
              </button>
              <button
                onClick={handleScrollToBooking}
                className="bg-transparent hover:bg-sage/5 text-sage border-2 border-sage/20 hover:border-sage font-bold px-6 py-3 rounded-full transition-all duration-300 text-sm"
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Qualifications Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-warm-cream w-full max-w-2xl max-h-[80vh] rounded-3xl overflow-hidden shadow-2xl border border-sage/10 flex flex-col animate-scaleUp">
            {/* Header */}
            <div className="px-6 py-5 bg-sage text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FaGraduationCap className="text-2xl text-coral" />
                <h3 className="font-serif-heading text-lg md:text-xl font-bold">Credentials & Expertise</h3>
              </div>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-white/80 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
                aria-label="Close credentials modal"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-charcoal/80 text-sm md:text-base leading-relaxed">
              {/* Education */}
              <div className="space-y-3">
                <h4 className="font-serif-heading text-base font-bold text-sage flex items-center space-x-2 border-b border-charcoal/5 pb-2">
                  <FaGraduationCap className="text-coral" />
                  <span>Academic Qualifications</span>
                </h4>
                <ul className="space-y-2 font-light pl-6 list-disc marker:text-coral">
                  {credentials.education.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Experience */}
              <div className="space-y-3">
                <h4 className="font-serif-heading text-base font-bold text-sage flex items-center space-x-2 border-b border-charcoal/5 pb-2">
                  <FaBriefcase className="text-coral" />
                  <span>Clinical & Counseling Experience</span>
                </h4>
                <ul className="space-y-2 font-light pl-6 list-disc marker:text-coral">
                  {credentials.experience.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Focus Areas */}
              <div className="space-y-3">
                <h4 className="font-serif-heading text-base font-bold text-sage flex items-center space-x-2 border-b border-charcoal/5 pb-2">
                  <FaAward className="text-coral" />
                  <span>Areas of Focus & Specialization</span>
                </h4>
                <ul className="space-y-2 font-light pl-6 list-disc marker:text-coral">
                  {credentials.expertise.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-charcoal/5 border-t border-charcoal/5 flex justify-end">
              <button 
                onClick={() => setModalOpen(false)}
                className="bg-sage hover:bg-sage/90 text-white font-medium px-6 py-2 rounded-full transition-colors shadow-md text-sm"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Simple Modal Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-scaleUp {
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
}
