import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  color: string;
  opacity: number;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let particles: Particle[] = [];
    const COLORS = ['#00d4ff', '#0088ff', '#00ffcc', '#7b2fff', '#ff6b35'];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouseMove);

    const spawn = () => {
      const count = Math.floor((canvas.width * canvas.height) / 8000);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 1000,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 1.5,
        size: Math.random() * 2.5 + 0.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        opacity: Math.random() * 0.7 + 0.2,
      }));
    };
    spawn();

    const project = (p: Particle) => {
      const fov = 500;
      const scale = fov / (fov + p.z);
      return {
        px: p.x * scale + canvas.width / 2 * (1 - scale),
        py: p.y * scale + canvas.height / 2 * (1 - scale),
        scale,
      };
    };

    let t = 0;
    const draw = () => {
      t++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x - canvas.width / 2;
      const my = mouseRef.current.y - canvas.height / 2;

      const sorted = [...particles].sort((a, b) => b.z - a.z);

      // Draw connections
      for (let i = 0; i < sorted.length; i++) {
        for (let j = i + 1; j < sorted.length; j++) {
          const a = sorted[i];
          const b = sorted[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 100) {
            const pa = project(a);
            const pb = project(b);
            ctx.beginPath();
            ctx.strokeStyle = a.color;
            ctx.globalAlpha = (1 - dist / 100) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.moveTo(pa.px, pa.py);
            ctx.lineTo(pb.px, pb.py);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of sorted) {
        const { px, py, scale } = project(p);

        // Mouse repel
        const dx = px - mouseRef.current.x;
        const dy = py - mouseRef.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) {
          p.vx += (dx / dist) * 0.15;
          p.vy += (dy / dist) * 0.15;
        }

        // Subtle drift toward center based on mouse
        p.vx += (mx / canvas.width) * 0.005;
        p.vy += (my / canvas.height) * 0.005;

        // Damping
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.vz *= 0.99;

        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Wrap
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        if (p.z < 0) p.z = 1000;
        if (p.z > 1000) p.z = 0;

        const r = p.size * scale * 2;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, r * 3);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, 'transparent');

        ctx.globalAlpha = p.opacity * scale;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, r * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: 'transparent' }}
    />
  );
}
