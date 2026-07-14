import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUserTie, FaCheck, FaBookOpen, FaPalette } from 'react-icons/fa';

export default function LearningSupport() {
  const supports = [
    {
      title: 'Remedial Therapy',
      desc: 'Individualized structured lessons to address learning difficulties and fill developmental academic gaps, bringing students up to age-appropriate learning standards.',
      icon: <FaGraduationCap className="text-2xl text-coral" />
    },
    {
      title: 'Learning Disability Management',
      desc: 'Strategic intervention designed specifically for students diagnosed with neurodevelopmental learning disorders, focusing on memory, organization, and visual-auditory processing.',
      icon: <FaBookOpen className="text-2xl text-coral" />
    },
    {
      title: 'Academic Skill Development',
      desc: 'Strengthening underlying reading comprehension, spelling rules, handwriting fluidity, spelling mechanics, and mathematical computations through specialized remedial tools.',
      icon: <FaPalette className="text-2xl text-coral" />
    },
    {
      title: 'Parent Guidance',
      desc: 'Collaborative consultations to train parents on home-based behavioral strategies, structured study routines, and accommodating learning needs in the home ecosystem.',
      icon: <FaUserTie className="text-2xl text-coral" />
    }
  ];

  const targetDifficulties = [
    {
      name: 'Dyslexia Support',
      desc: 'Phonological awareness, letter-sound association, reading decoding, sight word vocabulary, and reading comprehension support.'
    },
    {
      name: 'Dyscalculia Intervention',
      desc: 'Developing basic number sense, understanding mathematical operations, sequencing, visual patterns, and simple math logic.'
    },
    {
      name: 'Learning & Cognitive Difficulties',
      desc: 'Building focus, working memory, spatial organization, planning, self-monitoring, and study habits.'
    }
  ];

  return (
    <section id="learning-support" className="py-24 bg-warm-cream relative overflow-hidden">
      {/* Background circles */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-sage/5 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-[400px] h-[400px] bg-coral/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#DD7B5C] text-sm font-semibold tracking-widest uppercase bg-[#DD7B5C]/10 px-4 py-1.5 rounded-full inline-block">
            Specialized Education
          </span>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-4 text-[#2F4A3E] leading-tight">
            Academic & Learning Support
          </h2>
          <p className="text-[#2F4A3E]/70 mt-4 font-light text-base md:text-lg">
            Empowering students with learning differences to build self-confidence, improve academic skills, and achieve independence.
          </p>
          <div className="w-16 h-1 bg-[#DD7B5C] mx-auto mt-6" />
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {supports.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-[#2F4A3E]/5 shadow-md flex flex-col justify-between hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-coral/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-serif-heading text-lg font-bold text-[#2F4A3E]">
                  {item.title}
                </h3>
                <p className="text-[#2F4A3E]/70 text-sm font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Difficulties / Support targets */}
        <div className="bg-[#2D4E46] text-white p-8 md:p-12 rounded-3xl shadow-xl max-w-5xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 text-white/5 text-9xl pointer-events-none select-none translate-x-12 -translate-y-12">📚</div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-serif-heading text-2xl md:text-3xl font-bold leading-tight">
                Targeted Intervention Area
              </h3>
              <p className="text-white/80 text-sm font-light leading-relaxed">
                Focused methods to address learning barriers, boosting processing speed and academic confidence.
              </p>
            </div>
            
            <div className="lg:col-span-8 space-y-6">
              {targetDifficulties.map((diff, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                  <div className="w-6 h-6 rounded-full bg-coral flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5 shadow-sm">
                    <FaCheck className="text-[10px]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base tracking-wide text-white">{diff.name}</h4>
                    <p className="text-white/70 text-sm font-light mt-1 leading-relaxed">{diff.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
