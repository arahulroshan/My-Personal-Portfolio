import { motion } from 'motion/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Education() {
  const { education } = PROFILE;

  return (
    <section
      id="education"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 space-y-3"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-[#FF003C]">
            ACADEMIC FOUNDATION
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Education
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="interactive-card relative overflow-hidden rounded-3xl glass-panel-red p-7 sm:p-10 hover:border-[#FF003C]/70 transition-colors duration-300"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-[#FF003C]/12 blur-3xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF003C]/40 bg-[#FF003C]/15 text-[#FF003C]">
                <GraduationCap className="h-6 w-6" />
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {education.institution}
              </h3>

              <p className="text-base sm:text-lg font-medium text-white/90">
                {education.degree}
              </p>

              <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                <MapPin className="h-4 w-4 text-[#FF003C] shrink-0" />
                <span>{education.location}</span>
              </div>
            </div>

            <div className="flex flex-row lg:flex-col items-start lg:items-end gap-6 lg:gap-3 border-t lg:border-t-0 pt-5 lg:pt-0 border-white/10 shrink-0">
              <div className="lg:text-right">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#A1A1AA]">
                  DURATION
                </p>
                <p className="mt-1 font-display font-mono-tabular text-xl sm:text-2xl font-bold text-white">
                  {education.period}
                </p>
              </div>
              <div className="lg:text-right">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#A1A1AA]">
                  CUMULATIVE GPA
                </p>
                <p className="mt-1 font-display font-mono-tabular text-xl sm:text-2xl font-bold text-[#FF003C]">
                  {education.cgpa}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
