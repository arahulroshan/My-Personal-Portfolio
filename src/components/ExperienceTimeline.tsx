import { motion } from 'motion/react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14 space-y-3"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-[#FF003C]">
            PRACTICAL EXPERIENCE
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Internship Experience
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
            Hands-on virtual and remote internships focused on Data Science and Full-Stack Web Development.
          </p>
        </motion.div>

        {/* Vertical Timeline Container */}
        <div className="relative pl-8 sm:pl-12 space-y-10">
          {/* Glowing Electric Red Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#FF003C] via-[#B00020] to-transparent shadow-[0_0_16px_rgba(255,0,60,0.65)]"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Animated Timeline Marker */}
              <div
                aria-hidden="true"
                className="absolute -left-8 sm:-left-12 top-6 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg rotate-45 border border-[#FF003C] bg-[#0B0B0E] shadow-[0_0_18px_rgba(255,0,60,0.65)]"
              >
                <Briefcase className="-rotate-45 h-3.5 w-3.5 text-[#FF003C]" />
              </div>

              <div className="interactive-card rounded-3xl glass-panel p-6 sm:p-8 hover:border-[#FF003C]/55 transition-colors duration-300">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A1A1AA]">
                      <span className="font-mono-tabular font-semibold text-[#FF003C]">
                        INTERNSHIP {exp.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Mode: {exp.mode}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {exp.organization}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-white/85">
                      {exp.roleOrDomain}
                    </p>
                  </div>

                  <p className="font-mono-tabular text-xs sm:text-sm text-[#A1A1AA] md:text-right">
                    {exp.durationLabel}
                  </p>
                </div>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#FF003C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
