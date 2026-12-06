import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Github,
  Globe,
  Laptop,
  LayoutTemplate,
  LineChart,
  SearchCheck,
  Server,
  SquareTerminal,
  Table2,
  Terminal,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/skills';

function getSkillIcon(iconKey: SkillCategory['items'][number]['iconKey']) {
  switch (iconKey) {
    case 'python':
      return Terminal;
    case 'js':
      return FileCode2;
    case 'html':
      return Globe;
    case 'css':
      return LayoutTemplate;
    case 'sql':
      return Database;
    case 'pandas':
      return Table2;
    case 'numpy':
      return Cpu;
    case 'matplotlib':
      return BarChart3;
    case 'eda':
      return SearchCheck;
    case 'ml':
      return Brain;
    case 'analysis':
      return LineChart;
    case 'flask':
      return Flame;
    case 'git':
      return GitBranch;
    case 'github':
      return Github;
    case 'vscode':
      return Code2;
    case 'colab':
      return Laptop;
    case 'sqlite':
      return Server;
    case 'mongodb':
      return Database;
    case 'linux':
      return SquareTerminal;
    default:
      return Code2;
  }
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-[#FF003C]">
              TECHNICAL ARSENAL
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Skills &amp; Technologies
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
              Core programming languages, data science libraries, machine learning foundations,
              and development tools applied across academic and personal builds.
            </p>
          </motion.div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-[#0A0A0D]/90 p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold tracking-[0.06em] transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-[#FF003C] text-white shadow-[0_0_18px_rgba(255,0,60,0.4)]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold tracking-[0.06em] transition-all whitespace-nowrap shrink-0 ${
                  activeCategory === category.id
                    ? 'bg-[#FF003C] text-white shadow-[0_0_18px_rgba(255,0,60,0.4)]'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {visibleCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: catIdx * 0.06 }}
              className="space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {category.title}
                </h3>
                <span className="text-xs text-[#A1A1AA]">{category.subtitle}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.items.map((item) => {
                  const Icon = getSkillIcon(item.iconKey);
                  return (
                    <div
                      key={item.name}
                      className="group interactive-card relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10]/85 p-5 hover:border-[#FF003C]/65 hover:shadow-[0_0_28px_rgba(255,0,60,0.16)] transition-all duration-200"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#FF003C]/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      <div className="flex items-start gap-3.5">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF003C]/35 bg-[#FF003C]/10 text-[#FF003C] group-hover:bg-[#FF003C] group-hover:text-white transition-colors duration-200">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display text-base font-semibold text-white truncate">
                            {item.name}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                            {item.focus}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
