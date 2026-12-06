import { useState } from 'react';
import { Layers } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export default function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (project.visualType === 'quizmaster-svg' || !project.thumbnailUrl || imgError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#16060A] via-[#09090B] to-[#050505] ${className}`}
      >
        {/* Custom Geometric Vector Artwork for QuizMaster / Fallback */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          className="h-full w-full object-cover"
        >
          <defs>
            <radialGradient id={`qm-glow-${project.id}`} cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#FF003C" stopOpacity="0.34" />
              <stop offset="60%" stopColor="#B00020" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`qm-stroke-${project.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF003C" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="#060608" />
          <circle cx="200" cy="150" r="140" fill={`url(#qm-glow-${project.id})`} />
          {/* Precision grid */}
          <path
            d="M0 75 H400 M0 150 H400 M0 225 H400 M100 0 V300 M200 0 V300 M300 0 V300"
            stroke="#FFFFFF"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
          {/* Layered interactive quiz cards motif */}
          <rect
            x="64"
            y="52"
            width="272"
            height="196"
            rx="14"
            fill="#0D0D10"
            fillOpacity="0.9"
            stroke={`url(#qm-stroke-${project.id})`}
            strokeWidth="1.5"
          />
          {/* Question progress bar */}
          <rect x="88" y="76" width="224" height="6" rx="3" fill="#1F1F24" />
          <rect x="88" y="76" width="146" height="6" rx="3" fill="#FF003C" />
          {/* Simulated answer option bars */}
          <rect x="88" y="104" width="224" height="28" rx="6" fill="#151519" stroke="#27272A" />
          <rect
            x="88"
            y="142"
            width="224"
            height="28"
            rx="6"
            fill="#FF003C"
            fillOpacity="0.16"
            stroke="#FF003C"
          />
          <rect x="88" y="180" width="224" height="28" rx="6" fill="#151519" stroke="#27272A" />
          {/* Selection indicator nodes */}
          <circle cx="104" cy="118" r="4" fill="#52525B" />
          <circle cx="104" cy="156" r="4.5" fill="#FF003C" />
          <circle cx="104" cy="194" r="4" fill="#52525B" />
          <line x1="120" y1="118" x2="240" y2="118" stroke="#52525B" strokeWidth="3" strokeLinecap="round" />
          <line x1="120" y1="156" x2="265" y2="156" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="120" y1="194" x2="220" y2="194" stroke="#52525B" strokeWidth="3" strokeLinecap="round" />
        </svg>

        {imgError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4 text-center">
            <Layers className="h-7 w-7 text-[#FF003C] mb-2" />
            <span className="font-display text-sm font-semibold text-white">
              {project.shortTitle}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#08080A] ${className}`}>
      <img
        src={project.thumbnailUrl}
        alt={`${project.title} preview thumbnail`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/25 to-transparent"
      />
    </div>
  );
}
