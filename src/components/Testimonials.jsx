import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function Testimonials() {
  const reviews = [
    {
      initials: 'AP',
      name: 'Anjali P.',
      role: 'Parent of 8-year-old',
      service: 'Remedial Therapy & Dyslexia Support',
      stars: 5,
      text: "The remedial support sessions for my son diagnosed with Dyslexia made a huge difference in his reading confidence. Mahira K.M.'s approach is incredibly patient, structured, and child-friendly. We highly recommend her specialized guidance."
    },
    {
      initials: 'RK',
      name: 'Rohan & Kavya',
      role: 'Married Couple',
      service: 'Couples Counseling',
      stars: 5,
      text: "We attended couples counseling during a very difficult transition in our relationship. Mahira provided a secure, collaborative, and entirely non-judgmental space that helped us identify communication triggers and rebuild our trust."
    },
    {
      initials: 'MS',
      name: 'Meera S.',
      role: 'Corporate Professional',
      service: 'Stress & Anxiety Management',
      stars: 5,
      text: "Individual sessions helped me navigate severe panic triggers and professional burnout. I felt secure knowing my personal history was kept 100% confidential. The CBT tools I learned are practical and have helped me guide my own healing."
    },
    {
      initials: 'NH',
      name: 'Nikhil H.',
      role: 'Parent of 10-year-old',
      service: 'LD & Dyscalculia Intervention',
      stars: 5,
      text: "Mahira's individualized teaching program helped my daughter overcome intense math anxiety related to Dyscalculia. Her home-based routines and positive reinforcement strategies have transformed our study sessions at home."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for prev, 1 for next

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 120 : -120,
      opacity: 0
    })
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decors */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-sage/5 rounded-r-full filter blur-3xl -z-10" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-coral/5 rounded-l-full filter blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#DD7B5C] text-sm font-semibold tracking-widest uppercase bg-[#DD7B5C]/10 px-4 py-1.5 rounded-full inline-block">
            Client Experiences
          </span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-4 text-[#2F4A3E] leading-tight">
            Healing Testimonials
          </h2>
          <div className="w-16 h-1 bg-[#DD7B5C] mx-auto mt-6" />
        </div>

        {/* Carousel Slider */}
        <div className="relative bg-warm-cream/30 border border-charcoal/5 rounded-[40px] p-8 md:p-12 shadow-md max-w-4xl mx-auto min-h-[320px] flex flex-col justify-between overflow-hidden">
          <FaQuoteLeft className="text-4xl md:text-5xl text-sage/20 mb-6" />

          <div className="relative flex-grow flex flex-col justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 260, damping: 26 },
                  opacity: { duration: 0.25 }
                }}
                className="space-y-6 w-full"
              >
                <p className="text-charcoal/80 text-base md:text-lg font-light leading-relaxed italic">
                  "{reviews[currentIndex].text}"
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-charcoal/5">
                  {/* Author Info */}
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-sage text-white flex items-center justify-center font-bold text-sm shadow-md">
                      {reviews[currentIndex].initials}
                    </div>
                    <div>
                      <h4 className="font-serif-heading font-bold text-charcoal text-base">
                        {reviews[currentIndex].name}
                      </h4>
                      <span className="block text-xs text-charcoal/50 font-light">
                        {reviews[currentIndex].role} • <span className="text-sage font-medium">{reviews[currentIndex].service}</span>
                      </span>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex space-x-1 text-yellow-500">
                    {[...Array(reviews[currentIndex].stars)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-end space-x-3 mt-8 relative z-20">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-charcoal/10 hover:border-sage hover:bg-sage/5 text-charcoal hover:text-sage flex items-center justify-center transition-all cursor-pointer focus:outline-none hover:scale-105 active:scale-95 duration-200"
              aria-label="Previous testimonial"
            >
              <FaChevronLeft className="text-xs" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-charcoal/10 hover:border-sage hover:bg-sage/5 text-charcoal hover:text-sage flex items-center justify-center transition-all cursor-pointer focus:outline-none hover:scale-105 active:scale-95 duration-200"
              aria-label="Next testimonial"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
