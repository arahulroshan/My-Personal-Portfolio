import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import ProjectVisual from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#FF003C]/50 bg-[#0B0B0E] shadow-[0_30px_100px_rgba(0,0,0,0.95),0_0_50px_rgba(255,0,60,0.2)]"
          >
            {/* Top Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/80 text-white hover:border-[#FF003C] hover:bg-[#FF003C]/20 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Preview Banner */}
            <div className="relative h-56 sm:h-72 w-full border-b border-white/10">
              <ProjectVisual project={project} className="h-full w-full" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0E] via-[#0B0B0E]/60 to-transparent px-6 sm:px-8 pb-5 pt-12">
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#FF003C]">
                  <span className="font-mono-tabular">PROJECT {project.index}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-white/80">{project.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
                {project.description}
              </p>

              <div>
                <h4 className="text-xs font-semibold tracking-[0.16em] text-[#FF003C] mb-2.5">
                  KEY HIGHLIGHTS
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#FF003C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-[0.16em] text-white/60 mb-1.5">
                  TECHNOLOGIES USED
                </h4>
                <p className="text-sm font-medium text-white">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white hover:border-[#FF003C] hover:bg-[#FF003C]/15 transition-colors"
                >
                  <Github className="h-4 w-4 text-[#FF003C]" />
                  <span>View Repository on GitHub</span>
                </a>

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF003C] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,0,60,0.45)] hover:bg-[#FF1744] transition-colors"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
