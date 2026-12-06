import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  pulsePhase: number;
  depth: number;
}

interface GlowingOrb {
  xRatio: number;
  yRatio: number;
  baseRadius: number;
  phase: number;
  speed: number;
  driftX: number;
  driftY: number;
  alpha: number;
}

export default function LiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      x: width * 0.65,
      y: height * 0.4,
      targetX: width * 0.65,
      targetY: height * 0.4,
      active: false,
    };

    let scrollY = window.scrollY;

    const particles: Particle[] = [];
    const orbs: GlowingOrb[] = [
      { xRatio: 0.78, yRatio: 0.3, baseRadius: 340, phase: 0.2, speed: 0.0005, driftX: 48, driftY: 32, alpha: 0.16 },
      { xRatio: 0.22, yRatio: 0.68, baseRadius: 390, phase: 2.1, speed: 0.0004, driftX: 54, driftY: 40, alpha: 0.12 },
      { xRatio: 0.52, yRatio: 0.9, baseRadius: 320, phase: 4.0, speed: 0.00045, driftX: 40, driftY: 28, alpha: 0.1 },
    ];

    const initParticles = () => {
      particles.length = 0;
      const count = width < 768 ? 36 : 72;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.38,
          vy: -0.15 - Math.random() * 0.35,
          radius: 0.8 + Math.random() * 1.9,
          alpha: 0.18 + Math.random() * 0.55,
          pulsePhase: Math.random() * Math.PI * 2,
          depth: 0.35 + Math.random() * 0.85,
        });
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let rafId = 0;
    let startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = now - startTime;

      // Smooth pointer tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      const parallaxX = ((mouse.x - width * 0.5) / Math.max(width, 1)) * 26;
      const parallaxY = ((mouse.y - height * 0.5) / Math.max(height, 1)) * 20;

      // Base deep black canvas
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric red radial gradient following scroll and pointer
      const bgGrad = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        20,
        mouse.x,
        mouse.y,
        Math.max(width, height) * 0.65
      );
      bgGrad.addColorStop(0, 'rgba(255, 0, 60, 0.07)');
      bgGrad.addColorStop(0.45, 'rgba(176, 0, 32, 0.035)');
      bgGrad.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Animated crimson smoke orbs
      for (const orb of orbs) {
        const ox =
          orb.xRatio * width +
          Math.sin(elapsed * orb.speed + orb.phase) * orb.driftX -
          parallaxX * 0.6;
        const oy =
          orb.yRatio * height +
          Math.cos(elapsed * orb.speed * 0.85 + orb.phase) * orb.driftY -
          parallaxY * 0.6 -
          ((scrollY * 0.08) % (height * 0.4));
        const r = orb.baseRadius * (width < 768 ? 0.72 : 1);
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);
        grad.addColorStop(0, `rgba(255, 0, 60, ${orb.alpha})`);
        grad.addColorStop(0.5, `rgba(176, 0, 32, ${orb.alpha * 0.4})`);
        grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle diagonal electric light rays
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 3; i++) {
        const rayProgress = ((elapsed * 0.00008 + i * 0.34) % 1.4) - 0.2;
        const rayX = rayProgress * width + parallaxX * 0.4;
        const rayGrad = ctx.createLinearGradient(rayX - 180, 0, rayX + 260, height);
        rayGrad.addColorStop(0, 'rgba(255, 0, 60, 0)');
        rayGrad.addColorStop(0.5, 'rgba(255, 0, 60, 0.032)');
        rayGrad.addColorStop(1, 'rgba(255, 0, 60, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(rayX - 140, 0);
        ctx.lineTo(rayX + 80, 0);
        ctx.lineTo(rayX + 340, height);
        ctx.lineTo(rayX + 120, height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Flowing energy waves across lower / mid strata
      ctx.save();
      for (let w = 0; w < 2; w++) {
        ctx.beginPath();
        const waveBaseY = height * (0.42 + w * 0.28) - parallaxY * (0.3 + w * 0.2);
        const amp = 28 + w * 14;
        const freq = 0.0032 - w * 0.0007;
        const speed = elapsed * (0.0007 + w * 0.00025);
        for (let x = 0; x <= width; x += 24) {
          const y =
            waveBaseY +
            Math.sin(x * freq + speed) * amp +
            Math.cos(x * freq * 0.5 - speed * 0.8) * (amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w === 0 ? 'rgba(255, 0, 60, 0.11)' : 'rgba(255, 23, 68, 0.07)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
      ctx.restore();

      // Floating crimson embers & mouse-responsive particles
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 18000 && distSq > 4) {
              const force = (1 - Math.sqrt(distSq) / 135) * 0.35;
              p.x += (dx / Math.sqrt(distSq)) * force * 2.2;
              p.y += (dy / Math.sqrt(distSq)) * force * 2.2;
            }
          }

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const drawX = p.x - parallaxX * p.depth * 0.35;
        const drawY = p.y - parallaxY * p.depth * 0.35;
        const flicker = 0.72 + 0.28 * Math.sin(elapsed * 0.0022 + p.pulsePhase);
        const alpha = p.alpha * flicker;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 23, 68, ${alpha})`;
        ctx.fill();

        if (p.radius > 1.8) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.radius * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 0, 60, ${alpha * 0.16})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReducedMotion) {
      drawFrame(startTime);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none block"
    />
  );
}
