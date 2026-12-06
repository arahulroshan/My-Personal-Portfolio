import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, Code2, Database, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface AboutProps {
  portraitSrc: string | null;
}

const FOCUS_PILLARS = [
  {
    icon: Code2,
    title: 'Python & Web Systems',
    detail: 'Building structured backends with Flask and responsive frontend interfaces.',
  },
  {
    icon: Database,
    title: 'Data Analysis & EDA',
    detail: 'Cleaning, profiling, and visualizing multi-dimensional datasets with Pandas and Matplotlib.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    detail: 'Applying core machine learning fundamentals to extract actionable patterns from data.',
  },
];

export default function About({ portraitSrc }: AboutProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [portraitSrc]);

  const activePhoto = portraitSrc && !imgError ? portraitSrc : null;

  return (
    <section
      id="about"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 space-y-3"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-[#FF003C]">
            PROFILE OVERVIEW
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            ABOUT ME
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Portrait & Education Summary Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl glass-panel-red p-6 sm:p-8"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#070709] aspect-[4/4.2] mb-6">
              {activePhoto ? (
                <img
                  src={activePhoto}
                  alt="A. Rahul Roshan"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-[50%_15%] contrast-105 brightness-95"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#16070B] via-[#09090B] to-[#050505] p-6 text-center">
                  <div className="h-24 w-24 rounded-2xl border border-[#FF003C]/50 bg-[#0D0D10] flex items-center justify-center shadow-[0_0_32px_rgba(255,0,60,0.2)] mb-4">
                    <span className="font-display text-3xl font-bold tracking-[0.14em] text-white">
                      A<span className="text-[#FF003C]">R</span>R
                    </span>
                  </div>
                  <p className="font-display text-lg font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs tracking-[0.16em] text-[#A1A1AA]">
                    {PROFILE.kicker}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,0,60,0.22),transparent_55%),linear-gradient(to_top,rgba(0,0,0,0.75),transparent_50%)]"
              />
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[#FF003C]">
                <GraduationCap className="h-4 w-4" />
                <span>ACADEMIC TRACK</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white">
                {PROFILE.education.institution}
              </h3>
              <p className="text-sm text-[#A1A1AA]">
                {PROFILE.education.degree}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/80 font-mono-tabular">
                <span>{PROFILE.education.period}</span>
                <span aria-hidden="true" className="text-[#FF003C]">·</span>
                <span>CGPA: {PROFILE.education.cgpa}</span>
                <span aria-hidden="true" className="text-[#FF003C]">·</span>
                <span>{PROFILE.education.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Technical Focus Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between space-y-6"
          >
            <div className="rounded-3xl glass-panel p-6 sm:p-8 space-y-5">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`leading-relaxed ${
                    idx === 0
                      ? 'text-base sm:text-lg font-medium text-white'
                      : 'text-sm sm:text-base text-[#A1A1AA]'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="interactive-card rounded-2xl glass-panel p-5 hover:border-[#FF003C]/55 transition-colors duration-200"
                  >
                    <Icon className="h-5 w-5 text-[#FF003C] mb-3" />
                    <h3 className="font-display text-base font-semibold text-white mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#A1A1AA]">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
