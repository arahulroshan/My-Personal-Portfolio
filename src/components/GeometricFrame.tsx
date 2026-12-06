import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Upload, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface GeometricFrameProps {
  portraitSrc: string | null;
  onPortraitUpload: (url: string | null) => void;
}

export default function GeometricFrame({
  portraitSrc,
  onPortraitUpload,
}: GeometricFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [portraitSrc]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 1);
      setTilt({
        x: Math.max(-1, Math.min(1, nx)) * 12,
        y: Math.max(-1, Math.min(1, ny)) * 10,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onPortraitUpload(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const activePhoto = portraitSrc && !imgError ? portraitSrc : null;

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[490px] aspect-[4/4.6] flex items-center justify-center select-none"
    >
      {/* Ambient crimson backlight aura */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(255,0,60,0.42),rgba(176,0,32,0.18)_48%,transparent_75%)] blur-3xl pointer-events-none"
        style={{
          transform: `translate3d(${tilt.x * -0.8}px, ${tilt.y * -0.8}px, 0)`,
          transition: 'transform 200ms ease-out',
        }}
      />

      {/* Back-layer intersecting diagonal obsidian glass shard 1 */}
      <div
        aria-hidden="true"
        className="absolute -top-3 -left-3 sm:top-2 sm:left-0 w-[86%] h-[82%] pointer-events-none"
        style={{
          transform: `translate3d(${tilt.x * -1.1}px, ${tilt.y * -1.1}px, 0) rotate(-14deg)`,
          transition: 'transform 220ms ease-out',
        }}
      >
        <div
          className="w-full h-full bg-gradient-to-br from-[#141414]/85 via-[#070707]/90 to-black/95 backdrop-blur-md border border-[#FF003C]/55 shadow-[0_0_32px_rgba(255,0,60,0.22)]"
          style={{
            clipPath: 'polygon(12% 0%, 100% 6%, 88% 100%, 0% 92%)',
          }}
        />
      </div>

      {/* Back-layer diagonal glass shard 2 (intersecting opposite angle) */}
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -right-2 sm:bottom-2 sm:right-0 w-[82%] h-[84%] pointer-events-none"
        style={{
          transform: `translate3d(${tilt.x * 0.9}px, ${tilt.y * 0.9}px, 0) rotate(11deg)`,
          transition: 'transform 220ms ease-out',
        }}
      >
        <div
          className="w-full h-full bg-gradient-to-tl from-[#FF003C]/18 via-[#0B0B0B]/85 to-[#050505]/95 backdrop-blur-lg border border-white/20 shadow-[0_0_24px_rgba(255,255,255,0.06)]"
          style={{
            clipPath: 'polygon(6% 10%, 96% 0%, 92% 94%, 0% 100%)',
          }}
        />
      </div>

      {/* Core Floating Portrait Viewport with Angular Beveled Geometry */}
      <div
        className="animate-float-slow relative z-10 w-[84%] h-[86%] overflow-hidden border border-[#FF003C]/70 bg-[#070707] shadow-[0_24px_70px_rgba(0,0,0,0.9),0_0_45px_rgba(255,0,60,0.26)]"
        style={{
          clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)',
          transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.45}px, 0)`,
          transition: 'transform 180ms ease-out',
        }}
      >
        {/* Dramatic Red Studio Rim Lighting & Vignette inside frame */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(255,0,60,0.34),transparent_55%),radial-gradient(circle_at_18%_85%,rgba(176,0,32,0.42),transparent_60%),radial-gradient(ellipse_at_center,transparent_50%,rgba(5,5,5,0.68)_100%)] z-10 pointer-events-none"
        />

        {/* Animated diagonal light sweep */}
        <div
          aria-hidden="true"
          className="animate-edge-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent z-20 pointer-events-none"
        />

        {activePhoto ? (
          <img
            src={activePhoto}
            alt="A. Rahul Roshan portrait"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-[50%_15%] scale-[1.03] contrast-110 brightness-95"
          />
        ) : (
          /* Sculptural Dark Studio Monogram Silhouette Placeholder (No fake AI person) */
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#12070A] via-[#070707] to-[#040404] px-6 text-center">
            {/* Architectural grid lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 460"
              className="absolute inset-0 h-full w-full opacity-55"
            >
              <defs>
                <linearGradient id="crimsonRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF003C" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#B00020" stopOpacity="0.8" />
                </linearGradient>
                <radialGradient id="silhouetteGlow" cx="50%" cy="38%" r="48%">
                  <stop offset="0%" stopColor="#FF003C" stopOpacity="0.32" />
                  <stop offset="65%" stopColor="#B00020" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#050505" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="180" r="150" fill="url(#silhouetteGlow)" />
              {/* Diagonal intersecting vector struts */}
              <line x1="20" y1="390" x2="360" y2="35" stroke="url(#crimsonRim)" strokeWidth="1.2" strokeOpacity="0.45" />
              <line x1="55" y1="440" x2="395" y2="85" stroke="#FF003C" strokeWidth="0.9" strokeOpacity="0.3" />
              <line x1="0" y1="115" x2="310" y2="430" stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.16" />
              {/* Minimal sculptural bust silhouette */}
              <path
                d="M200 105 C232 105 254 130 254 164 C254 198 232 224 200 224 C168 224 146 198 146 164 C146 130 168 105 200 105 Z"
                fill="#0D0D0F"
                stroke="url(#crimsonRim)"
                strokeWidth="1.6"
              />
              <path
                d="M84 415 C92 315 138 268 200 268 C262 268 308 315 316 415"
                fill="#0A0A0C"
                stroke="url(#crimsonRim)"
                strokeWidth="1.6"
              />
              {/* Orbital precision arc */}
              <circle
                cx="200"
                cy="205"
                r="138"
                fill="none"
                stroke="#FF003C"
                strokeOpacity="0.25"
                strokeWidth="1"
                strokeDasharray="6 10"
              />
            </svg>

            <div className="relative z-20 mt-44 flex flex-col items-center">
              <span className="font-display text-3xl sm:text-4xl font-bold tracking-[0.2em] text-white">
                A.R.R
              </span>
              <span className="mt-2 text-xs tracking-[0.18em] text-[#A1A1AA]">
                PORTRAIT SLOT READY
              </span>
            </div>
          </div>
        )}

        {/* Measured bottom scrim & easy portrait switcher */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-2 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-6 pt-10 pb-4">
          <div className="text-left">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#FF003C]">
              {PROFILE.kicker}
            </p>
            <p className="text-xs text-white/85 truncate">{PROFILE.fullName}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Upload profile portrait photo"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Upload your profile photo to preview"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/75 px-2.5 py-1.5 text-[11px] font-medium text-white hover:border-[#FF003C] hover:bg-[#FF003C]/20 transition-colors"
            >
              <Upload className="h-3.5 w-3.5 text-[#FF003C]" />
              <span>{activePhoto ? 'Replace' : 'Add Photo'}</span>
            </button>
            {activePhoto && (
              <button
                type="button"
                onClick={() => onPortraitUpload(null)}
                title="Reset portrait"
                aria-label="Reset portrait photo"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-black/75 p-1.5 text-[#A1A1AA] hover:text-white hover:border-[#FF003C] transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Foreground intersecting diagonal crimson light blades */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 560"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        style={{
          transform: `translate3d(${tilt.x * 1.15}px, ${tilt.y * 1.15}px, 0)`,
          transition: 'transform 160ms ease-out',
        }}
      >
        {/* Sharp diagonal obsidian glass shards crossing edges */}
        <polygon
          points="335,28 485,82 448,188 310,126"
          fill="rgba(10,10,10,0.58)"
          stroke="#FF003C"
          strokeWidth="1.5"
          className="animate-edge-pulse"
        />
        <polygon
          points="15,365 162,438 128,530 -10,462"
          fill="rgba(12,12,12,0.62)"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.2"
        />
        {/* Electric red intersecting laser edges */}
        <line
          x1="28"
          y1="140"
          x2="188"
          y2="-10"
          stroke="#FF003C"
          strokeWidth="2"
          strokeOpacity="0.9"
        />
        <line
          x1="312"
          y1="548"
          x2="478"
          y2="375"
          stroke="#FF1744"
          strokeWidth="2"
          strokeOpacity="0.85"
        />
        <line
          x1="365"
          y1="18"
          x2="470"
          y2="145"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
      </svg>
    </div>
  );
}
