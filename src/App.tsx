import React, { useState } from 'react';
import { translations } from './translations';
import { Logo } from './components/Logo';
import { FadeIn } from './components/FadeIn';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Button } from './components/Button';
import { FeaturedVideo } from './components/FeaturedVideo';
import { 
  TrendingUp, 
  PieChart, 
  CreditCard, 
  Target, 
  Calculator, 
  BookOpen, 
  Users, 
  CheckCircle2, 
  Youtube,
  ArrowRight,
  Shield
} from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'en' | 'ta'>('en');
  const t = translations[lang];

  const curriculumIcons = [Target, PieChart, TrendingUp, CreditCard, Calculator, Shield];

  return (
    <div className="min-h-screen selection:bg-brand selection:text-white bg-paper-alt">
      <Navbar lang={lang} setLang={setLang} t={t} />

      <main>
        <Hero t={t} />
        <FeaturedVideo t={t} />

        {/* About Section */}
        <section className="py-32 bg-paper-alt border-b-2 border-ink relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center border-4 border-ink bg-white p-10 lg:p-20 shadow-[20px_20px_0px_0px_rgba(15,23,42,1)] relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-brand text-white px-6 py-2 font-black uppercase tracking-widest text-xs border-2 border-ink">
                {t.about.tag}
              </div>
              <FadeIn>
                <h3 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter text-ink mb-10 leading-[0.9]">{t.about.title}</h3>
                <div className="space-y-6">
                  <p className="text-xl text-ink font-medium leading-relaxed">
                    {t.about.p1}
                  </p>
                  <p className="text-xl text-ink/60 font-medium leading-relaxed italic">
                    {t.about.p2}
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* What You'll Learn Section */}
        <section id="playlists" className="py-32 bg-white border-b-2 border-ink">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center max-w-3xl mx-auto mb-24">
                <span className="text-brand font-black uppercase tracking-[0.3em] text-xs mb-4 block">{t.curriculum.tag}</span>
                <h3 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter text-ink mb-8">{t.curriculum.title}</h3>
                <p className="text-xl text-ink/60 font-medium">{t.curriculum.desc}</p>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-l-4 border-t-4 border-ink">
              {t.curriculum.items.map((item, idx) => {
                const Icon = curriculumIcons[idx] || Target;
                return (
                  <FadeIn key={idx} delay={idx * 0.1} className="bg-white p-12 border-r-4 border-b-4 border-ink group hover:bg-brand transition-all duration-500 cursor-default">
                    <div className="w-16 h-16 bg-white border-4 border-ink text-brand flex items-center justify-center mb-10 shadow-[6px_6px_0px_0px_rgba(168,85,247,1)] group-hover:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] group-hover:text-ink transition-all">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="flex gap-2 items-center mb-4">
                      <span className="text-xs font-black uppercase text-ink/30 font-mono tracking-tighter group-hover:text-white/50 transition-colors">0{idx + 1} / {t.curriculum.featureLabel}</span>
                    </div>
                    <h4 className="text-2xl font-black uppercase tracking-tight text-ink mb-4 group-hover:text-white transition-colors leading-none">{item.title}</h4>
                    <p className="text-ink/70 font-bold group-hover:text-white/80 transition-colors leading-relaxed">{item.desc}</p>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* Signature Series Section */}
        <section className="py-32 bg-ink text-white border-b-2 border-ink relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="absolute inset-0 bg-brand/20 blur-3xl"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
              <FadeIn className="order-2 lg:order-1 relative mt-20 lg:mt-0">
                <div className="absolute -inset-4 bg-brand/20 blur-2xl animate-pulse"></div>
                <div className="relative bg-white text-ink p-12 lg:p-16 border-4 border-ink shadow-[24px_24px_0px_0px_rgba(168,85,247,1)] transform -rotate-1 group hover:rotate-0 transition-transform duration-500 overflow-hidden">
                  {/* Pattern Overlay for Card */}
                  <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-cover bg-center" style={{ backgroundImage: 'url("/assets/patternhotizontal.png")' }}></div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-brand border-4 border-ink flex items-center justify-center mb-10 -rotate-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                      <BookOpen className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-6xl font-black uppercase tracking-tighter mb-6 leading-[0.85]">
                      {t.series.cardTitle1} <br/>
                      <span className="text-brand">{t.series.cardTitle2}</span>
                    </h3>
                    <p className="text-xl text-ink/70 mb-10 font-bold italic">{t.series.cardDesc}</p>
                    <div className="inline-block text-xs font-black tracking-[0.2em] uppercase text-white bg-ink px-4 py-2 border-2 border-ink shadow-[4px_4px_0px_0px_rgba(168,85,247,1)]">
                      {t.series.cardTag}
                    </div>
                  </div>
                </div>
              </FadeIn>
              
              <FadeIn className="order-1 lg:order-2">
                <span className="text-brand font-black uppercase tracking-[0.3em] text-xs mb-6 block">{t.series.tag}</span>
                <h3 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-10 leading-none">{t.series.title}</h3>
                <p className="text-2xl text-white/70 font-medium leading-relaxed mb-12">
                  {t.series.desc}
                </p>
                <a href="#subscribe" className="inline-flex items-center bg-brand text-ink px-10 py-5 font-black uppercase tracking-widest text-sm hover:bg-white transition-all shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 cursor-pointer">
                  {t.series.link} <ArrowRight className="w-5 h-5 ml-3" />
                </a>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Why Join Section */}
        <section className="py-32 bg-paper-alt border-b-2 border-ink">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center max-w-3xl mx-auto mb-24">
                <span className="text-brand font-black uppercase tracking-[0.3em] text-xs mb-4 block">{t.community.tag}</span>
                <h3 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter text-ink">{t.community.title}</h3>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {t.community.items.map((item, idx) => (
                <FadeIn key={idx} delay={idx * 0.1} className="bg-white border-4 border-ink p-8 shadow-[12px_12px_0px_0px_rgba(15,23,42,0.05)] hover:shadow-[12px_12px_0px_0px_rgba(168,85,247,1)] transition-all duration-300">
                  <div className="flex gap-6">
                    <div className="shrink-0">
                      <div className="w-12 h-12 bg-brand border-4 border-ink flex items-center justify-center text-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-2xl font-black uppercase tracking-tight text-ink mb-3 leading-none">{item.title}</h4>
                      <p className="text-ink/60 font-bold leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Who This is For */}
        <section className="py-32 bg-white border-b-2 border-ink relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="relative z-10 border-4 border-ink bg-white p-12 md:p-24 shadow-[32px_32px_0px_0px_rgba(168,85,247,1)]">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Users className="w-80 h-80 text-ink" />
              </div>
              
              <h3 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter text-ink mb-12 leading-[0.85]">{t.forYou.title}</h3>
              <p className="text-2xl text-ink mb-12 font-black uppercase tracking-widest border-l-8 border-brand pl-8">{t.forYou.subtitle}</p>
              
              <div className="space-y-6 mb-16">
                {t.forYou.items.map((item, idx) => (
                  <div key={idx} className="flex items-start text-ink bg-paper-alt p-6 border-2 border-ink group hover:bg-ink hover:text-white transition-colors duration-300">
                    <span className="bg-brand text-ink border-2 border-ink font-black w-8 h-8 flex items-center justify-center shrink-0 mr-6 text-sm group-hover:bg-white transition-colors">{idx + 1}</span>
                    <span className="text-lg font-bold leading-snug">{item}</span>
                  </div>
                ))}
              </div>
              
              <p className="text-2xl text-ink font-black uppercase tracking-tighter italic">
                {t.forYou.conclusion}
              </p>
            </FadeIn>
          </div>
        </section>

        {/* CTA Section */}
        <section id="subscribe" className="py-40 bg-brand border-b-2 border-ink text-center relative overflow-hidden">
          {/* Main Pattern Texture */}
          <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none bg-cover bg-center" style={{ backgroundImage: 'url("/assets/patternhotizontal.png")' }}></div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeIn>
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-ink mb-10 leading-[0.85]">{t.cta.title}</h2>
              <div className="bg-white border-4 border-ink p-10 shadow-[16px_16px_0px_0px_rgba(15,23,42,1)] mb-16 rotate-1">
                <p className="text-2xl text-ink font-bold leading-relaxed text-left">
                  {t.cta.desc}
                </p>
              </div>
              
              <Button
                href="https://www.youtube.com/@financekaaran"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="xl"
                className="hover:bg-white hover:text-ink shadow-[12px_12px_0px_0px_rgba(255,255,255,1)]"
              >
                <Youtube className="w-10 h-10 text-brand mr-6" />
                <span>{t.cta.btn}</span>
              </Button>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-ink text-white py-20 border-t-4 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-4 mb-10">
            <Logo className="w-auto h-10 text-brand" />
          </div>
          <div className="flex justify-center flex-wrap gap-10 mb-12">
            <a 
              href="https://www.youtube.com/@financekaaran" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white/50 hover:text-brand font-black uppercase tracking-widest text-xs transition-colors cursor-pointer relative group"
            >
              {t.footer.links[0]}
              <span className="absolute -bottom-2 left-0 w-0 h-1 bg-brand group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="#playlists" 
              className="text-white/50 hover:text-brand font-black uppercase tracking-widest text-xs transition-colors cursor-pointer relative group"
            >
              {t.footer.links[1]}
              <span className="absolute -bottom-2 left-0 w-0 h-1 bg-brand group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
          <p className="text-white/30 font-bold text-xs uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>
      </footer>
    </div>
  );
}
