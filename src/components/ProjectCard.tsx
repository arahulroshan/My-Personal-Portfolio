import { ExternalLink, Github, Maximize2 } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import ProjectVisual from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  isFront: boolean;
  depthFactor: number;
  onSelectDetails: (project: ProjectItem) => void;
  onFocusCard: () => void;
}

export default function ProjectCard({
  project,
  isFront,
  depthFactor,
  onSelectDetails,
  onFocusCard,
}: ProjectCardProps) {
  const brightness = Math.max(0.42, 0.55 + (depthFactor + 1) * 0.24);
  const opacity = Math.max(0.36, 0.42 + (depthFactor + 1) * 0.3);

  return (
    <article
      onClick={() => {
        if (isFront) {
          onSelectDetails(project);
        } else {
          onFocusCard();
        }
      }}
      style={{
        opacity,
        filter: `brightness(${brightness.toFixed(2)})`,
      }}
      className={`group interactive-card relative flex h-full w-full flex-col overflow-hidden rounded-2xl transition-[border-color,box-shadow] duration-300 cursor-pointer ${
        isFront
          ? 'bg-[#0D0D10]/95 border border-[#FF003C]/75 shadow-[0_24px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(255,0,60,0.28)]'
          : 'bg-[#0A0A0C]/90 border border-white/12 shadow-[0_18px_45px_rgba(0,0,0,0.75)] hover:border-[#FF003C]/45'
      }`}
    >
      {/* Thumbnail Preview */}
      <div className="relative h-44 sm:h-48 w-full shrink-0 overflow-hidden border-b border-white/10">
        <ProjectVisual project={project} className="h-full w-full" />
        <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium tracking-[0.14em]">
          <span className="font-mono-tabular text-[#FF003C] bg-black/75 backdrop-blur-sm px-2 py-0.5 rounded">
            PROJECT {project.index}
          </span>
          <span className="text-white/80 bg-black/75 backdrop-blur-sm px-2 py-0.5 rounded truncate max-w-[170px]">
            {project.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2.5">
          <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white line-clamp-1">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm leading-relaxed text-[#A1A1AA] line-clamp-3">
            {project.description}
          </p>

          {/* Clean unboxed technology list */}
          <p className="pt-1 text-[11px] sm:text-xs font-medium text-white/75 leading-relaxed">
            {project.technologies.join(' · ')}
          </p>
        </div>

        {/* Interactive Actions */}
        <div
          className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white hover:border-[#FF003C]/70 hover:bg-[#FF003C]/15 transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5 text-[#FF003C]" />
              <span>GitHub</span>
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF003C] px-3 py-1.5 text-xs font-semibold text-white shadow-[0_0_16px_rgba(255,0,60,0.4)] hover:bg-[#FF1744] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectDetails(project)}
            aria-label={`Open details for ${project.title}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Details</span>
            <Maximize2 className="h-3.5 w-3.5 text-[#FF003C]" />
          </button>
        </div>
      </div>
    </article>
  );
}
