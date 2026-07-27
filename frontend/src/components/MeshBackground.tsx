'use client';

import { useEffect, useRef } from 'react';

export default function MeshBackground() {
  return (
    <div className="mesh-bg" aria-hidden="true">
      <div className="mesh-blob mesh-blob-1" />
      <div className="mesh-blob mesh-blob-2" />
      <div className="mesh-blob mesh-blob-3" />
    </div>
  );
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: number;
  alpha: number;
  pulse: number;
  pulseSpeed: number;
  tentacles: number;
  tentacleLength: number;
  phase: number;
}

export function BioluminescentCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const dprRef = useRef(typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = dprRef.current;
    const particles: Particle[] = [];
    particlesRef.current = particles;

    function resize() {
      if (!canvas) return;
      const rect = canvas.parentElement!.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    }

    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(35, Math.floor((window.innerWidth * window.innerHeight) / 30000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3 * dpr,
        vy: (Math.random() - 0.5) * 0.2 * dpr,
        radius: (Math.random() * 4 + 2) * dpr,
        hue: Math.random() > 0.5 ? 168 : 258,
        alpha: Math.random() * 0.4 + 0.2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.015 + 0.005,
        tentacles: Math.floor(Math.random() * 4) + 3,
        tentacleLength: (Math.random() * 30 + 20) * dpr,
        phase: Math.random() * Math.PI * 2,
      });
    }

    function handleMouse(e: MouseEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) * dpr,
        y: (e.clientY - rect.top) * dpr,
      };
    }
    canvas.addEventListener('mousemove', handleMouse);

    let hidden = false;
    function handleVisibility() {
      hidden = document.hidden;
      if (!hidden) requestAnimationFrame(draw);
    }
    document.addEventListener('visibilitychange', handleVisibility);

    function draw() {
      if (!canvas || !ctx || hidden) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;

      for (const p of particles) {
        p.pulse += p.pulseSpeed;
        p.phase += 0.02;
        const pulseAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse));

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150 * dpr && dist > 0) {
          const force = (150 * dpr - dist) / (150 * dpr) * 0.5;
          p.vx -= (dx / dist) * force * 0.1;
          p.vy -= (dy / dist) * force * 0.1;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.995;
        p.vy *= 0.995;

        if (p.x < -50) p.x = canvas.width + 50;
        if (p.x > canvas.width + 50) p.x = -50;
        if (p.y < -50) p.y = canvas.height + 50;
        if (p.y > canvas.height + 50) p.y = -50;

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 6);
        glow.addColorStop(0, `hsla(${p.hue}, 80%, 65%, ${pulseAlpha * 0.3})`);
        glow.addColorStop(0.5, `hsla(${p.hue}, 80%, 55%, ${pulseAlpha * 0.08})`);
        glow.addColorStop(1, `hsla(${p.hue}, 80%, 50%, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, ${pulseAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `hsla(${p.hue}, 70%, 60%, ${pulseAlpha * 0.25})`;
        ctx.lineWidth = 1 * dpr;
        for (let t = 0; t < p.tentacles; t++) {
          const angle = (t / p.tentacles) * Math.PI * 2 + p.phase;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          const cx1 = p.x + Math.cos(angle + 0.5) * p.tentacleLength * 0.5;
          const cy1 = p.y + Math.sin(angle + 0.5) * p.tentacleLength * 0.5;
          const cx2 = p.x + Math.cos(angle - 0.3) * p.tentacleLength * 0.8;
          const cy2 = p.y + Math.sin(angle - 0.3 + Math.sin(p.phase) * 0.3) * p.tentacleLength;
          ctx.bezierCurveTo(cx1, cy1, cx2, cy2,
            p.x + Math.cos(angle) * p.tentacleLength,
            p.y + Math.sin(angle) * p.tentacleLength
          );
          ctx.stroke();
        }
      }

      animRef.current = requestAnimationFrame(draw);
    }

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouse);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}
