import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown, FaCalendarAlt, FaEnvelope, FaLeaf } from 'react-icons/fa';
import logo from '../assets/logo.png';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const particleCount = 35;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
      initParticles();
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 1;
        this.speedX = (Math.random() - 0.5) * 0.15;
        this.speedY = (Math.random() - 0.5) * 0.15;
        this.alpha = Math.random() * 0.4 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = '#4A7C6F'; // Sage green dots
        ctx.fill();
        ctx.restore();
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const handleScrollTo = (id) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 bg-gradient-to-tr from-warm-cream via-[#FAF8F4] to-[#E6EEEB]"
    >
      {/* Floating Particles Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"
      />

      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[#D8E6E2]/40 rounded-full filter blur-3xl -z-10 animate-pulse duration-[8s]" />
      <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] bg-[#F3EBE1]/60 rounded-full filter blur-3xl -z-10 animate-pulse duration-[10s]" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-20">
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 md:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 bg-[#E8EFECEF] px-4 py-1.5 rounded-full w-max">
              <FaLeaf className="text-sage text-sm" />
              <span className="text-sage text-[10px] sm:text-xs font-bold tracking-widest uppercase">
                Happy Healing Clinic
              </span>
            </div>
            <h1 className="font-serif-heading text-4xl sm:text-5xl lg:text-6xl text-charcoal font-bold leading-[1.15] tracking-tight">
              You are not <span className="text-sage italic font-normal">alone</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            className="text-lg md:text-xl text-charcoal/80 max-w-xl font-light leading-relaxed"
          >
            Professional psychological care through compassionate, evidence-based therapy for children, adolescents, adults, couples, and families.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="grid grid-cols-2 gap-4 max-w-md pt-2"
          >
            <div className="flex items-center space-x-2 text-charcoal/70">
              <span className="text-sage text-sm">🌿</span>
              <span className="text-xs font-semibold">Compassionate Care</span>
            </div>
            <div className="flex items-center space-x-2 text-charcoal/70">
              <span className="text-sage text-sm">🧠</span>
              <span className="text-xs font-semibold">Evidence-Based Therapy</span>
            </div>
            <div className="flex items-center space-x-2 text-charcoal/70">
              <span className="text-sage text-sm">🔒</span>
              <span className="text-xs font-semibold">100% Confidential</span>
            </div>
            <div className="flex items-center space-x-2 text-charcoal/70">
              <span className="text-sage text-sm">🧸</span>
              <span className="text-xs font-semibold">Child-Friendly Care</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <button
              onClick={() => handleScrollTo('#book-appointment')}
              className="bg-[#E8836A] hover:bg-[#d8755c] text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3 hover:-translate-y-0.5 cursor-pointer text-sm uppercase tracking-wider"
            >
              <FaCalendarAlt className="text-sm" />
              <span>Book Appointment</span>
            </button>
            <button
              onClick={() => handleScrollTo('#contact')}
              className="bg-transparent border-2 border-sage/30 text-sage hover:border-sage font-bold px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center space-x-2 hover:-translate-y-0.5 cursor-pointer text-sm uppercase tracking-wider bg-white/20"
            >
              <FaEnvelope className="text-sm" />
              <span>Contact Us</span>
            </button>
          </motion.div>
        </div>

        {/* Right Side: Calming Logo Blob */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96"
          >
            {/* Morphing gradient background blob */}
            <div className="absolute inset-0 bg-gradient-to-tr from-sage via-[#6E9E91] to-coral opacity-25 rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] animate-[morph_15s_infinite_ease-in-out]" />
            
            {/* Main visual container */}
            <div className="absolute inset-4 bg-gradient-to-br from-[#E6EEEB] via-warm-cream to-[#F3EBE1] rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] shadow-2xl overflow-hidden border border-white/40 flex flex-col justify-center items-center text-center p-8 select-none animate-[morph_20s_infinite_ease-in-out_2s]">
              {/* Inner details/calming symbols */}
              <div className="space-y-4 max-w-xs text-charcoal/75">
                <img src={logo} alt="Happy Healing Logo" className="w-24 h-24 object-contain mx-auto animate-bounce duration-[4s]" />
                <h3 className="font-serif-heading text-2xl font-bold text-sage">Happy Healing</h3>
                <p className="text-xs tracking-wider uppercase font-semibold text-charcoal/60">Counselling & Support</p>
                <div className="w-12 h-0.5 bg-sage/30 mx-auto" />
                <p className="text-xs font-light italic leading-relaxed text-charcoal/70">"Every individual deserves a safe, confidential, and non-judgmental space where they can be heard."</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={() => handleScrollTo('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer text-charcoal/60 hover:text-sage transition-colors duration-300 z-20"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold mb-2">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <FaChevronDown className="text-base" />
        </motion.div>
      </motion.button>

      {/* CSS Custom Keyframe Animation for Morphing Blobs */}
      <style>{`
        @keyframes morph {
          0% {
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          }
          34% {
            border-radius: 70% 30% 50% 50% / 30% 60% 40% 70%;
          }
          67% {
            border-radius: 50% 60% 30% 70% / 50% 30% 60% 50%;
          }
          100% {
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          }
        }
      `}</style>
    </section>
  );
}
