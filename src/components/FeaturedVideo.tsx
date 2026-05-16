import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Target, Heart, Flag, ArrowUpRight, Sparkles } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface FeaturedVideoProps {
  t: any;
}

const FloatingIcon = ({ children, initialX, initialY, duration, delay }: any) => (
  <motion.div
    initial={{ x: initialX, y: initialY, opacity: 0 }}
    animate={{ 
      y: [initialY, initialY - 30, initialY],
      rotate: [0, 5, -5, 0],
      opacity: [0, 0.3, 0.3, 0]
    }}
    transition={{ 
      duration, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay
    }}
    className="absolute pointer-events-none text-brand/20 hidden lg:block"
  >
    {children}
  </motion.div>
);

export const FeaturedVideo: React.FC<FeaturedVideoProps> = ({ t }) => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [200, 1000], [0, -80]);

  const missionKeywords = [
    "FINANCIAL INCLUSION", "EMPOWERMENT", "SOCIAL IMPACT", "AWARENESS", 
    "TAMIL FIRST", "NO JARGON", "TRANSPARENCY", "ACCESSIBILITY"
  ];

  return (
    <section className="relative py-32 lg:py-48 bg-paper-alt border-b-4 border-ink overflow-hidden">
      {/* Background Decor */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]" 
        style={{ backgroundImage: 'radial-gradient(#0f172a 2px, transparent 2px)', backgroundSize: '48px 48px' }}
      ></div>
      <div 
        className="absolute bottom-0 left-0 w-full h-1/2 opacity-[0.02] pointer-events-none bg-repeat" 
        style={{ backgroundImage: 'url("/assets/patternhotizontal.png")', backgroundSize: '300px' }}
      ></div>

      {/* Floating Mission Icons */}
      <FloatingIcon initialX="15%" initialY="25%" duration={7} delay={0.5}>
        <Target size={100} strokeWidth={3} />
      </FloatingIcon>
      <FloatingIcon initialX="80%" initialY="35%" duration={9} delay={1.5}>
        <Heart size={80} strokeWidth={3} />
      </FloatingIcon>
      <FloatingIcon initialX="10%" initialY="70%" duration={11} delay={2.5}>
        <Flag size={90} strokeWidth={3} />
      </FloatingIcon>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-16 items-center">
          
          {/* Left Side: Title & Tag */}
          <div className="text-left order-2 lg:order-1 mb-16 lg:mb-0">
            <FadeIn>
              <div className="inline-flex items-center space-x-2 bg-brand text-white border-2 border-ink px-4 py-2 font-black uppercase tracking-widest text-[10px] mb-8 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                <Sparkles size={12} className="mr-1" />
                {t.video.tag}
              </div>
              <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter text-ink leading-[0.85]">
                {t.video.title.split(' ').map((word: string, i: number) => (
                  <span key={i} className={i % 2 === 1 ? "text-brand italic" : ""}>
                    {word}{' '}
                  </span>
                ))}
              </h2>
            </FadeIn>
          </div>

          {/* Center: Video Player */}
          <div className="flex justify-center order-1 lg:order-2 mb-16 lg:mb-0">
            <FadeIn delay={0.2}>
              <motion.div 
                style={{ y: yParallax }}
                className="relative group w-full max-w-[340px]"
              >
                {/* Neobrutalist Stacked Frames */}
                <div className="absolute -top-4 -left-4 w-full h-full border-4 border-ink -z-10 group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform" />
                <div className="absolute top-4 left-4 w-full h-full bg-brand border-4 border-ink -z-20 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
                
                <div className="relative bg-white border-4 border-ink p-3 shadow-2xl overflow-hidden">
                  <div className="aspect-[9/16] bg-ink overflow-hidden relative">
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/yHCelcr1yKI"
                      title="Featured Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                    
                    {/* Floating Sticker */}
                    <div className="absolute top-4 right-4 bg-ink text-white border-2 border-white px-3 py-1 font-black text-[10px] uppercase tracking-tighter rotate-12 shadow-[4px_4px_0px_0px_rgba(168,85,247,1)]">
                      ORIGIN STORY
                    </div>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          </div>

          {/* Right Side: Description */}
          <div className="order-3">
            <FadeIn delay={0.4}>
              <div className="bg-white border-4 border-ink p-8 shadow-[12px_12px_0px_0px_rgba(168,85,247,1)] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <ArrowUpRight size={48} />
                </div>
                <p className="text-xl lg:text-2xl text-ink font-bold leading-relaxed relative z-10">
                  {t.video.desc}
                </p>
                <div className="mt-8 pt-8 border-t-2 border-ink/10">
                  <div className="flex items-center space-x-3 text-brand font-black uppercase tracking-widest text-xs">
                    <span className="w-8 h-1 bg-brand" />
                    <span>Join the journey</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>

      {/* Mission Ticker */}
      <div className="mt-24 border-y-4 border-ink bg-ink overflow-hidden whitespace-nowrap py-6 rotate-1 scale-110">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          {[...missionKeywords, ...missionKeywords].map((item, idx) => (
            <span key={idx} className="inline-flex items-center mx-12 text-3xl font-black uppercase tracking-tighter text-white/20 italic">
              <Sparkles className="w-6 h-6 text-brand mr-6" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
