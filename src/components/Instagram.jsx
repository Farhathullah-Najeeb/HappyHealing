import React, { useState, useEffect } from 'react';
import { FaInstagram, FaHeart, FaComment, FaLeaf } from 'react-icons/fa';

export default function Instagram() {
  const [loading, setLoading] = useState(true);

  const posts = [
    {
      title: 'Mental Health Support',
      tag: '#YouAreNotAlone',
      content: 'Healing is not linear. It requires patience, clinical guidance, and self-compassion. Remember that reaching out is a strength.',
      color: 'bg-gradient-to-tr from-sage to-[#6E9E91]',
      textLight: true,
      likes: '142',
      comments: '12'
    },
    {
      title: 'Understanding Dyslexia',
      tag: '#LearningSupport',
      content: 'Dyslexia is not a lack of intelligence. It is a unique brain wiring. Our structured remedial teaching unlocks a child\'s potential.',
      color: 'bg-[#F2ECE4] border border-charcoal/5',
      textLight: false,
      likes: '98',
      comments: '7'
    },
    {
      title: 'Parenting Guide',
      tag: '#HappyParenting',
      content: 'Replace punishment with active listening and positive reinforcement. A secure child-parent bond builds lifelong resilience.',
      color: 'bg-gradient-to-tr from-coral to-[#EE9682]',
      textLight: true,
      likes: '185',
      comments: '24'
    },
    {
      title: 'CBT Strategies',
      tag: '#CopingSkills',
      content: 'Notice the thought -> Challenge the trigger -> Reframe the narrative. Cognitive Behavioral Therapy gives you sustainable mental tools.',
      color: 'bg-[#E7EEEB] border border-charcoal/5',
      textLight: false,
      likes: '120',
      comments: '9'
    },
    {
      title: 'Couple Communication',
      tag: '#HealthyRelationships',
      content: 'Communication problems arise when we listen to reply instead of listening to understand. Empathy is the foundation of couples counseling.',
      color: 'bg-[#2D4E46]',
      textLight: true,
      likes: '156',
      comments: '18'
    },
    {
      title: 'Mindful Grounding',
      tag: '#SelfCare',
      content: 'Use the 5-4-3-2-1 technique: 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste. Relieve anxiety in minutes.',
      color: 'bg-warm-cream border border-charcoal/5',
      textLight: false,
      likes: '210',
      comments: '31'
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5 seconds mock load delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-24 bg-[#FAF8F4] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-coral/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 bg-pink-500/10 px-4 py-1.5 rounded-full w-max mx-auto mb-4 border border-pink-500/20 text-pink-600">
            <FaInstagram className="text-sm" />
            <span className="text-xs uppercase tracking-widest font-semibold">Social Connection</span>
          </div>
          <h2 className="font-serif-heading text-3xl md:text-5xl font-bold mt-2 text-charcoal leading-tight">
            Latest from Instagram
          </h2>
          <p className="text-charcoal/70 mt-4 font-light text-base md:text-lg">
            Stay connected with clinical psychological tips, learning disability guidelines, and self-care resources.
          </p>
          <div className="w-16 h-1 bg-coral mx-auto mt-6" />
        </div>

        {/* Mock Instagram Feed */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
            {[...Array(6)].map((_, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-charcoal/5 flex flex-col animate-pulse"
              >
                {/* Header Skeleton */}
                <div className="px-5 py-4 flex items-center justify-between border-b border-charcoal/5">
                  <div className="flex items-center space-x-3 w-full">
                    <div className="w-8 h-8 rounded-full bg-charcoal/10" />
                    <div className="space-y-1.5 flex-grow">
                      <div className="w-24 h-2.5 bg-charcoal/10 rounded-full" />
                      <div className="w-32 h-2 bg-charcoal/5 rounded-full" />
                    </div>
                  </div>
                </div>
                {/* Body Skeleton */}
                <div className="aspect-square bg-charcoal/5 flex flex-col justify-between p-8">
                  <div className="w-16 h-2.5 bg-charcoal/10 rounded-full" />
                  <div className="space-y-2.5">
                    <div className="w-full h-3 bg-charcoal/10 rounded-full" />
                    <div className="w-[90%] h-3 bg-charcoal/10 rounded-full" />
                    <div className="w-[75%] h-3 bg-charcoal/10 rounded-full" />
                  </div>
                  <div className="w-20 h-2 bg-charcoal/10 rounded-full" />
                </div>
                {/* Footer Skeleton */}
                <div className="px-5 py-4 flex items-center justify-between border-t border-charcoal/5">
                  <div className="w-16 h-2 bg-charcoal/10 rounded-full" />
                  <div className="w-10 h-2 bg-charcoal/10 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
            {posts.map((post, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-charcoal/5 flex flex-col group"
              >
                {/* Instagram post header */}
                <div className="px-5 py-4 flex items-center justify-between border-b border-charcoal/5">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-sage/10 border border-sage/20 flex items-center justify-center text-sage">
                      <FaLeaf className="text-sm" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-charcoal">happy_healing____</span>
                      <span className="block text-[10px] text-charcoal/50 font-light">Consultant Psychologist</span>
                    </div>
                  </div>
                  <FaInstagram className="text-charcoal/30 group-hover:text-pink-600 transition-colors duration-300" />
                </div>

                {/* Instagram post body (The graphic text) */}
                <div className={`aspect-square p-8 flex flex-col justify-between ${post.color} relative overflow-hidden select-none`}>
                  <span className={`text-[10px] uppercase font-bold tracking-widest ${post.textLight ? 'text-white/60' : 'text-charcoal/40'}`}>
                    {post.title}
                  </span>
                  
                  <p className={`text-base font-serif-heading italic leading-relaxed ${post.textLight ? 'text-white/90' : 'text-charcoal/80'}`}>
                    "{post.content}"
                  </p>

                  <div className="flex justify-between items-center">
                    <span className={`text-xs font-semibold ${post.textLight ? 'text-white/70' : 'text-charcoal/60'}`}>
                      {post.tag}
                    </span>
                    <div className="w-6 h-0.5 bg-current opacity-30" />
                  </div>
                </div>

                {/* Instagram post footer (Likes and Actions) */}
                <div className="px-5 py-4 flex items-center justify-between text-xs text-charcoal/70 border-t border-charcoal/5">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1 hover:text-red-500 transition-colors cursor-pointer">
                      <FaHeart />
                      <span className="font-semibold">{post.likes}</span>
                    </span>
                    <span className="flex items-center space-x-1 hover:text-sage transition-colors cursor-pointer">
                      <FaComment />
                      <span className="font-semibold">{post.comments}</span>
                    </span>
                  </div>
                  <span className="text-[10px] text-charcoal/40 uppercase font-medium">View Post</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Action Button */}
        <div className="text-center">
          <a
            href="https://www.instagram.com/happy_healing____"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-pink-600 to-coral hover:opacity-95 text-white font-medium px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer text-base"
          >
            <FaInstagram className="text-xl" />
            <span>Follow Happy Healing on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
}
