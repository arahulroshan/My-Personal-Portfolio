import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const TOTAL = PROJECTS.length;
const STEP_DEG = 360 / TOTAL;

function normalizeAngle(deg: number): number {
  return ((((deg % 360) + 540) % 360) - 180);
}

export default function ProjectCarousel() {
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [radius, setRadius] = useState(440);
  const [cardWidth, setCardWidth] = useState(330);

  const angleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Responsive orbit radius so 7 cards never cause horizontal overflow
  useEffect(() => {
    const updateDimensions = () => {
      const w = window.innerWidth;
      if (w >= 1280) {
        setRadius(455);
        setCardWidth(340);
      } else if (w >= 1024) {
        setRadius(390);
        setCardWidth(310);
      } else if (w >= 640) {
        setRadius(305);
        setCardWidth(285);
      } else {
        setRadius(215);
        setCardWidth(Math.min(272, w - 56));
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Continuous infinite rAF rotation + smooth target easing
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      if (targetAngleRef.current !== null) {
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) < 0.08) {
          angleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
        } else {
          angleRef.current += diff * Math.min(1, dt * 7.5);
        }
        setOrbitAngle(angleRef.current);
      } else if (!isHovered && !userPaused && !selectedProject && !prefersReducedMotion) {
        // Continuous clockwise exhibition orbit (~11 deg/sec)
        angleRef.current -= dt * 11.5;
        setOrbitAngle(angleRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isHovered, userPaused, selectedProject]);

  // Identify which card is currently closest to front (world angle 0)
  const frontIndex = PROJECTS.reduce((bestIdx, _, idx) => {
    const currDist = Math.abs(normalizeAngle(orbitAngle + idx * STEP_DEG));
    const bestDist = Math.abs(normalizeAngle(orbitAngle + bestIdx * STEP_DEG));
    return currDist < bestDist ? idx : bestIdx;
  }, 0);

  // Smoothly rotate shortest path to place `targetIdx` at front (0 deg)
  const focusProjectIndex = useCallback((targetIdx: number) => {
    const currentBase = targetAngleRef.current ?? angleRef.current;
    const currentCardWorld = currentBase + targetIdx * STEP_DEG;
    const shortestDelta = -normalizeAngle(currentCardWorld);
    targetAngleRef.current = currentBase + shortestDelta;
  }, []);

  const handleStep = (direction: 'prev' | 'next') => {
    const nextIdx =
      direction === 'next'
        ? (frontIndex + 1) % TOTAL
        : (frontIndex - 1 + TOTAL) % TOTAL;
    focusProjectIndex(nextIdx);
  };

  // Touch swipe support for mobile/tablet
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 40) {
      handleStep(deltaX < 0 ? 'next' : 'prev');
    }
  };

  return (
    <section
      id="work"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#FF003C]">
              3D EXHIBITION SHOWCASE
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Featured Engineering &amp; Data Projects
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
              Explore all seven projects arranged around an infinite 3D orbital platform. Hover to
              pause, drag or use controls to inspect any project, and click to view full details.
            </p>
          </div>

          {/* Orbit Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleStep('prev')}
              aria-label="Previous project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0D0D10]/90 text-white hover:border-[#FF003C] hover:bg-[#FF003C]/15 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? 'Resume orbit rotation' : 'Pause orbit rotation'}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-[#0D0D10]/90 px-4 text-xs font-semibold tracking-[0.1em] text-white hover:border-[#FF003C] transition-colors"
            >
              {userPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#FF003C]" />
                  <span>RESUME</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#FF003C]" />
                  <span>PAUSE</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleStep('next')}
              aria-label="Next project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0D0D10]/90 text-white hover:border-[#FF003C] hover:bg-[#FF003C]/15 transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3D Circular Orbit Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="carousel-stage relative mx-auto h-[470px] sm:h-[500px] w-full flex items-center justify-center select-none"
        >
          {/* Glowing Exhibition Platform Disc beneath orbit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 h-24 w-[82%] max-w-3xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,0,60,0.22)_0%,rgba(176,0,32,0.08)_45%,transparent_72%)] blur-xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 h-px w-[72%] max-w-2xl bg-gradient-to-r from-transparent via-[#FF003C]/50 to-transparent"
          />

          {/* 3D Ring */}
          <div
            className="carousel-ring relative flex items-center justify-center"
            style={{ width: cardWidth, height: 410 }}
          >
            {PROJECTS.map((project, idx) => {
              const worldAngle = orbitAngle + idx * STEP_DEG;
              const norm = normalizeAngle(worldAngle);
              const depthFactor = Math.cos((norm * Math.PI) / 180);
              const isFront = idx === frontIndex;
              const zIndex = Math.round((depthFactor + 1) * 50);

              return (
                <div
                  key={project.id}
                  className="carousel-card-slot absolute inset-0"
                  style={{
                    zIndex,
                    transform: `rotateY(${worldAngle}deg) translateZ(${radius}px)`,
                    pointerEvents: depthFactor > -0.25 ? 'auto' : 'none',
                  }}
                >
                  <ProjectCard
                    project={project}
                    isFront={isFront}
                    depthFactor={depthFactor}
                    onSelectDetails={setSelectedProject}
                    onFocusCard={() => focusProjectIndex(idx)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Manual Direct Selector Track */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {PROJECTS.map((project, idx) => {
            const active = idx === frontIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => focusProjectIndex(idx)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#FF003C] text-white shadow-[0_0_20px_rgba(255,0,60,0.45)]'
                    : 'border border-white/10 bg-[#0D0D10]/80 text-[#A1A1AA] hover:border-[#FF003C]/50 hover:text-white'
                }`}
              >
                <span className="font-mono-tabular mr-1.5 opacity-80">{project.index}</span>
                <span>{project.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
