import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Youtube, TrendingUp, ArrowUpRight, DollarSign, PieChart } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { Button } from './Button';

interface HeroProps {
  t: any;
}

const FloatingShape = ({ children, initialX, initialY, duration, delay }: any) => (
  <motion.div
    initial={{ x: initialX, y: initialY, opacity: 0, rotate: 0 }}
    animate={{ 
      y: [initialY, initialY - 40, initialY],
      rotate: [0, 10, -10, 0],
      opacity: [0, 0.4, 0.4, 0]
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

export const Hero: React.FC<HeroProps> = ({ t }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  const tickerItems = [
    "ASSET ALLOCATION", "EMERGENCY FUND", "COMPOUND INTEREST", "CREDIT SCORE", 
    "MUTUAL FUNDS", "EQUITY", "DEBT", "INDEX FUNDS", "BUDGETING", "NET WORTH"
  ];

  return (
    <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 overflow-hidden bg-white border-b-4 border-ink">
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.04]" 
        style={{ backgroundImage: 'radial-gradient(#0f172a 2px, transparent 2px)', backgroundSize: '40px 40px' }}
      ></div>
      
      {/* Floating Neobrutalist Elements */}
      <FloatingShape initialX="10%" initialY="20%" duration={8} delay={0}>
        <DollarSign size={120} strokeWidth={3} />
      </FloatingShape>
      <FloatingShape initialX="85%" initialY="15%" duration={10} delay={1}>
        <TrendingUp size={100} strokeWidth={3} />
      </FloatingShape>
      <FloatingShape initialX="75%" initialY="60%" duration={12} delay={2}>
        <PieChart size={80} strokeWidth={3} />
      </FloatingShape>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
          
          {/* Content Side */}
          <div className="relative z-10">
            <FadeIn>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center space-x-2 bg-ink text-white border-2 border-ink px-4 py-2 font-black uppercase tracking-[0.2em] text-[10px] mb-8 shadow-[4px_4px_0px_0px_rgba(168,85,247,1)]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
                </span>
                <span>{t.hero.badge}</span>
              </motion.div>
              
              <h1 className="text-5xl lg:text-[7rem] font-black text-ink leading-[0.85] mb-8 uppercase tracking-tighter">
                <motion.span 
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "circOut" }}
                  className="block italic"
                >
                  {t.hero.title1}
                </motion.span>
                <motion.span 
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "circOut" }}
                  className="block text-brand relative"
                >
                  {t.hero.title2}
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, delay: 1 }}
                    className="absolute -bottom-2 left-0 h-4 bg-ink/5 -z-10"
                  />
                </motion.span>
              </h1>

              <p className="text-2xl text-ink/80 font-bold leading-tight mb-12 max-w-xl border-l-4 border-brand pl-6">
                {t.hero.desc}
              </p>
            </FadeIn>

            <div className="space-y-16">
              <FadeIn delay={0.6}>
                <div className="flex">
                  <Button
                    href="https://www.youtube.com/@financekaaran"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="xl"
                  >
                    <Youtube className="w-10 h-10 text-white mr-6" />
                    <span>{t.hero.btnSubscribe}</span>
                  </Button>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Visual Side */}
          <div className="mt-24 lg:mt-0 relative">
            <motion.div 
              style={{ y: y1 }}
              className="absolute -top-20 -right-20 w-80 h-80 bg-brand/30 rounded-full blur-[100px] -z-10"
            />
            
            <FadeIn delay={0.8}>
              <motion.div 
                style={{ y: y2 }}
                className="relative group"
              >
                {/* Neobrutalist Frames */}
                <div className="absolute -top-6 -left-6 w-full h-full border-4 border-ink -z-10" />
                <div className="absolute top-6 left-6 w-full h-full bg-brand border-4 border-ink -z-20" />
                
                <div className="relative bg-white border-4 border-ink p-4 shadow-2xl overflow-hidden transform group-hover:-rotate-2 transition-transform duration-500">
                  <div className="aspect-[4/5] bg-paper-alt flex items-center justify-center relative overflow-hidden">
                    <img 
                      src="/assets/Frame 85.png" 
                      alt="Finance Kaaran" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Animated Overlay Elements */}
                    <motion.div 
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute top-8 left-8 bg-white border-4 border-ink px-6 py-3 font-black uppercase tracking-tighter text-xl shadow-[8px_8px_0px_0px_rgba(168,85,247,1)]"
                    >
                      100% RAW
                    </motion.div>
                    
                    <div className="absolute bottom-8 right-8 bg-ink text-brand border-4 border-brand px-6 py-3 font-black uppercase tracking-widest text-sm rotate-12">
                      <ArrowUpRight className="inline-block mr-2" />
                      Tamil First
                    </div>
                  </div>
                </div>

                {/* Accent Shapes */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-12 -left-12 w-24 h-24 bg-brand border-4 border-ink flex items-center justify-center -rotate-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
                >
                  <TrendingUp className="text-ink w-12 h-12" />
                </motion.div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Ticker Marquee */}
      <div className="mt-32 border-y-4 border-ink bg-brand overflow-hidden whitespace-nowrap py-4">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center mx-8 text-2xl font-black uppercase tracking-tighter text-ink italic">
              <span className="w-3 h-3 bg-ink rounded-full mr-4" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
