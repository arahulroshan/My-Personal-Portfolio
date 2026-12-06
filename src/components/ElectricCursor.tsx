import { useEffect, useRef } from 'react';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  isBurst: boolean;
}

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

interface LightningBolt {
  points: { x: number; y: number }[];
  life: number;
  maxLife: number;
}

export default function ElectricCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const isTouchDevice =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouchDevice || prefersReducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    document.body.classList.add('custom-cursor-active');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const pointer = {
      x: -100,
      y: -100,
      ringX: -100,
      ringY: -100,
      visible: false,
      hoveringInteractive: false,
      flashAlpha: 0,
    };

    const sparks: Spark[] = [];
    const trail: TrailPoint[] = [];
    const bolts: LightningBolt[] = [];

    const MAX_SPARKS = 90;
    const MAX_TRAIL = 20;

    const spawnSparks = (x: number, y: number, count: number, burst: boolean) => {
      for (let i = 0; i < count; i++) {
        if (sparks.length >= MAX_SPARKS) {
          sparks.shift();
        }
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 2.2 + Math.random() * 5.2 : 0.4 + Math.random() * 1.9;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          maxLife: burst ? 24 + Math.random() * 16 : 16 + Math.random() * 12,
          size: burst ? 1.5 + Math.random() * 2.2 : 1 + Math.random() * 1.4,
          isBurst: burst,
        });
      }
    };

    const spawnBolt = (x: number, y: number, radius = 34) => {
      const segments = 4 + Math.floor(Math.random() * 3);
      const baseAngle = Math.random() * Math.PI * 2;
      const pts = [{ x, y }];
      let cx = x;
      let cy = y;
      for (let i = 1; i <= segments; i++) {
        const step = radius / segments;
        const jitterAngle = baseAngle + (Math.random() - 0.5) * 1.25;
        cx += Math.cos(jitterAngle) * step;
        cy += Math.sin(jitterAngle) * step;
        pts.push({ x: cx, y: cy });
      }
      bolts.push({ points: pts, life: 1, maxLife: 10 });
    };

    let lastX = -100;
    let lastY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.visible = true;

      const target = e.target as HTMLElement | null;
      pointer.hoveringInteractive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"], .interactive-card')
      );

      const dx = pointer.x - lastX;
      const dy = pointer.y - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 3) {
        trail.push({ x: pointer.x, y: pointer.y, life: 1 });
        if (trail.length > MAX_TRAIL) {
          trail.shift();
        }
        if (Math.random() < 0.65) {
          spawnSparks(pointer.x, pointer.y, dist > 20 ? 2 : 1, false);
        }
        if (dist > 36 && Math.random() < 0.25) {
          spawnBolt(pointer.x, pointer.y, 26);
        }
        lastX = pointer.x;
        lastY = pointer.y;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (!pointer.visible) return;
      spawnSparks(e.clientX, e.clientY, 18, true);
      spawnBolt(e.clientX, e.clientY, 46);
      spawnBolt(e.clientX, e.clientY, 42);
      pointer.flashAlpha = 0.65;
    };

    const handleMouseLeave = () => {
      pointer.visible = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.visible) {
        pointer.ringX += (pointer.x - pointer.ringX) * 0.22;
        pointer.ringY += (pointer.y - pointer.ringY) * 0.22;
      }

      // Draw fading electric trail
      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(255, 0, 60, ${curr.life * 0.45})`;
          ctx.lineWidth = 1.6 * curr.life;
          ctx.stroke();
        }
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.08;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      // Draw lightning bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const bolt = bolts[i];
        ctx.beginPath();
        bolt.points.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = `rgba(255, 110, 140, ${bolt.life * 0.9})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        bolt.life -= 1 / bolt.maxLife;
        if (bolt.life <= 0) bolts.splice(i, 1);
      }

      // Update & draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= s.isBurst ? 0.94 : 0.96;
        s.vy *= s.isBurst ? 0.94 : 0.96;
        s.life -= 1 / s.maxLife;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fillStyle = s.isBurst
          ? `rgba(255, 80, 110, ${s.life})`
          : `rgba(255, 0, 60, ${s.life * 0.85})`;
        ctx.fill();
      }

      // Draw click flash + cursor ring + core dot
      if (pointer.visible) {
        if (pointer.flashAlpha > 0.01) {
          const flashGrad = ctx.createRadialGradient(
            pointer.x,
            pointer.y,
            0,
            pointer.x,
            pointer.y,
            52
          );
          flashGrad.addColorStop(0, `rgba(255, 255, 255, ${pointer.flashAlpha * 0.7})`);
          flashGrad.addColorStop(0.35, `rgba(255, 0, 60, ${pointer.flashAlpha * 0.5})`);
          flashGrad.addColorStop(1, 'rgba(255, 0, 60, 0)');
          ctx.fillStyle = flashGrad;
          ctx.beginPath();
          ctx.arc(pointer.x, pointer.y, 52, 0, Math.PI * 2);
          ctx.fill();
          pointer.flashAlpha *= 0.82;
        }

        const ringRadius = pointer.hoveringInteractive ? 22 : 14;
        const glowRadius = pointer.hoveringInteractive ? 36 : 22;

        const glow = ctx.createRadialGradient(
          pointer.ringX,
          pointer.ringY,
          2,
          pointer.ringX,
          pointer.ringY,
          glowRadius
        );
        glow.addColorStop(0, pointer.hoveringInteractive ? 'rgba(255, 0, 60, 0.34)' : 'rgba(255, 0, 60, 0.18)');
        glow.addColorStop(1, 'rgba(255, 0, 60, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.ringX, pointer.ringY, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pointer.ringX, pointer.ringY, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = pointer.hoveringInteractive
          ? 'rgba(255, 23, 68, 0.95)'
          : 'rgba(255, 0, 60, 0.72)';
        ctx.lineWidth = pointer.hoveringInteractive ? 1.8 : 1.3;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 5.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 0, 60, 0.9)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none block"
    />
  );
}
