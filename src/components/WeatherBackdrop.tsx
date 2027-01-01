import { useEffect, useRef } from 'react';
import type { WeatherTheme } from './weatherTypes';

interface WeatherBackdropProps {
  theme: WeatherTheme;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  driftPhase: number;
  driftAmp: number;
  rotation: number;
  rotationSpeed: number;
  colorIndex: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
}

const SPRING_COLORS = ['#f472b6', '#f9a8d4', '#fbcfe8', '#fde68a'];
const AUTUMN_COLORS = ['#f59e0b', '#ea580c', '#fbbf24', '#d97706'];

function createParticle(
  theme: WeatherTheme,
  width: number,
  height: number,
  startRandomY: boolean
): Particle {
  const y = startRandomY ? Math.random() * height : -28 - Math.random() * 80;
  const x = Math.random() * (width + 100) - 50;

  if (theme === 'winter') {
    const depth = Math.random();
    return {
      x,
      y,
      size: 1.3 + depth * 3.4,
      speedY: 0.45 + depth * 1.25,
      speedX: (Math.random() - 0.5) * 0.35,
      opacity: 0.28 + depth * 0.65,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 0.35 + depth * 0.85,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      colorIndex: 0,
    };
  }

  if (theme === 'rain') {
    const depth = Math.random();
    return {
      x,
      y: startRandomY ? Math.random() * height : -50 - Math.random() * 140,
      size: 14 + depth * 18,
      speedY: 7.5 + depth * 6,
      speedX: -1.6 - depth * 1.1,
      opacity: 0.14 + depth * 0.28,
      driftPhase: 0,
      driftAmp: 0,
      rotation: 0,
      rotationSpeed: 0,
      colorIndex: 0,
    };
  }

  if (theme === 'spring') {
    const depth = Math.random();
    return {
      x,
      y,
      size: 4 + depth * 5.5,
      speedY: 0.55 + depth * 0.9,
      speedX: 0.3 + Math.random() * 0.5,
      opacity: 0.35 + depth * 0.5,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 0.55 + depth * 0.95,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.035,
      colorIndex: Math.floor(Math.random() * SPRING_COLORS.length),
    };
  }

  const depth = Math.random();
  return {
    x,
    y,
    size: 5 + depth * 6.5,
    speedY: 0.65 + depth * 0.95,
    speedX: 0.45 + Math.random() * 0.65,
    opacity: 0.4 + depth * 0.48,
    driftPhase: Math.random() * Math.PI * 2,
    driftAmp: 0.75 + depth * 1.2,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.04,
    colorIndex: Math.floor(Math.random() * AUTUMN_COLORS.length),
  };
}

export function WeatherBackdrop({ theme }: WeatherBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getCount = () => {
      if (theme === 'rain') return Math.min(110, Math.max(48, Math.floor(width / 14)));
      if (theme === 'winter') return Math.min(110, Math.max(52, Math.floor(width / 14)));
      return Math.min(46, Math.max(20, Math.floor(width / 32)));
    };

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

    const particles: Particle[] = Array.from({ length: getCount() }, () =>
      createParticle(theme, width, height, true)
    );
    const ripples: Ripple[] = [];

    const drawSnowflake = (p: Particle) => {
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.2);
      grad.addColorStop(0, `rgba(255, 255, 255, ${p.opacity})`);
      grad.addColorStop(0.45, `rgba(186, 230, 253, ${p.opacity * 0.55})`);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawRain = (p: Particle) => {
      ctx.strokeStyle = `rgba(103, 232, 249, ${p.opacity})`;
      ctx.lineWidth = 1.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + p.speedX * 1.9, p.y + p.size);
      ctx.stroke();
    };

    const drawPetal = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = SPRING_COLORS[p.colorIndex];
      ctx.shadowColor = SPRING_COLORS[p.colorIndex];
      ctx.shadowBlur = 8;
      ctx.globalAlpha = p.opacity;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawLeaf = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = AUTUMN_COLORS[p.colorIndex];
      ctx.shadowColor = AUTUMN_COLORS[p.colorIndex];
      ctx.shadowBlur = 7;
      ctx.globalAlpha = p.opacity;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.quadraticCurveTo(p.size * 0.9, -p.size * 0.15, 0, p.size);
      ctx.quadraticCurveTo(-p.size * 0.9, -p.size * 0.15, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    const drawRipples = () => {
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += 0.65;
        r.opacity -= 0.008;
        if (r.opacity <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(34, 211, 238, ${r.opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (theme === 'rain') {
          p.x += p.speedX;
          p.y += p.speedY;
          drawRain(p);
          if (p.y > height + 20) {
            if (ripples.length < 14 && Math.random() < 0.28) {
              ripples.push({
                x: Math.max(20, Math.min(width - 20, p.x)),
                y: height - 10 - Math.random() * 60,
                radius: 2,
                maxRadius: 20 + Math.random() * 14,
                opacity: 0.28,
              });
            }
            Object.assign(p, createParticle(theme, width, height, false));
          }
        } else {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(tick * 0.015 + p.driftPhase) * p.driftAmp;
          p.rotation += p.rotationSpeed;

          if (theme === 'winter') {
            drawSnowflake(p);
          } else if (theme === 'spring') {
            drawPetal(p);
          } else {
            drawLeaf(p);
          }

          if (p.y > height + 30 || p.x > width + 60 || p.x < -60) {
            Object.assign(p, createParticle(theme, width, height, false));
          }
        }
      }

      if (theme === 'rain') {
        drawRipples();
      }

      animationId = window.requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationId);
      } else {
        animationId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {/* Slowly drifting ambient aurora light orbs */}
      <div className="aurora-orb-a absolute -right-32 -top-28 h-[520px] w-[520px] rounded-full blur-3xl" />
      <div className="aurora-orb-b absolute -left-36 top-[32%] h-[460px] w-[460px] rounded-full blur-3xl" />
      <div className="aurora-orb-c absolute bottom-[-140px] right-[18%] h-[480px] w-[480px] rounded-full blur-3xl" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
