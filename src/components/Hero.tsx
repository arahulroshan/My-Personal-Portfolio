import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import GeometricFrame from './GeometricFrame';
import MagneticButton from './MagneticButton';

interface HeroProps {
  portraitSrc: string | null;
  onPortraitUpload: (url: string | null) => void;
}

export default function Hero({ portraitSrc, onPortraitUpload }: HeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative z-10 pt-24 pb-12 sm:pt-28 sm:pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Wide Rounded Rectangular Hero Frame */}
        <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-br from-[#0D0D0F]/92 via-[#070708]/94 to-[#0C0507]/95 backdrop-blur-xl shadow-[0_30px_100px_rgba(0,0,0,0.85),0_0_60px_rgba(255,0,60,0.08)]">
          {/* Subtle inner red rim reflections */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-1/4 h-72 w-72 rounded-full bg-[#FF003C]/16 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-[#B00020]/20 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF003C]/65 to-transparent"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 min-h-[calc(100vh-9.5rem)]">
            {/* LEFT SIDE: Typography & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-[0.26em] text-[#FF003C]">
                {PROFILE.kicker}
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[0.98]"
                style={{
                  fontSize: 'clamp(2.65rem, 5.6vw, 5.15rem)',
                  textWrap: 'balance',
                }}
              >
                {PROFILE.fullName}
              </h1>

              <p className="font-display text-sm sm:text-base md:text-lg font-semibold tracking-[0.14em] text-white/90">
                {PROFILE.subtitle}
              </p>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
                &ldquo;{PROFILE.introQuote}&rdquo;
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton
                  onClick={() => scrollTo('work')}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#FF003C] px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.1em] text-white shadow-[0_0_26px_rgba(255,0,60,0.45)] hover:bg-[#FF1744] hover:shadow-[0_0_34px_rgba(255,23,68,0.72)] transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>VIEW MY WORK</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/[0.03] px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.1em] text-white hover:border-[#FF003C]/70 hover:bg-[#FF003C]/10 transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  GET IN TOUCH
                </MagneticButton>
              </div>
            </motion.div>

            {/* RIGHT SIDE: Geometric Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex items-center justify-center"
            >
              <GeometricFrame
                portraitSrc={portraitSrc}
                onPortraitUpload={onPortraitUpload}
              />
            </motion.div>
          </div>

          {/* Bottom Scroll Indicator */}
          <div className="relative z-10 flex justify-center pb-6">
            <button
              type="button"
              onClick={() => scrollTo('work')}
              aria-label="Scroll to projects"
              className="group inline-flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[#A1A1AA] hover:text-white transition-colors"
            >
              <span className="flex h-7 w-4.5 items-start justify-center rounded-full border border-white/25 p-1 group-hover:border-[#FF003C]">
                <span className="animate-scroll-wheel h-1.5 w-1 rounded-full bg-[#FF003C]" />
              </span>
              <span className="inline-flex items-center gap-1">
                SCROLL
                <ChevronDown className="h-3.5 w-3.5 text-[#FF003C]" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
