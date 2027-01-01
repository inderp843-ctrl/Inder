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
  variant?: 'crystal' | 'micro-crystal' | 'dot';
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
  const y = startRandomY ? Math.random() * height : -30 - Math.random() * 80;
  const x = Math.random() * (width + 100) - 50;

  if (theme === 'winter') {
    const roll = Math.random();
    const depth = Math.random();

    if (roll < 0.30) {
      // Detailed crisp 6-pointed branched crystal snowflake (Telegram style)
      const isHero = depth > 0.45;
      return {
        x,
        y,
        size: isHero ? 8.5 + depth * 6 : 5.2 + depth * 4,
        speedY: 0.34 + depth * 0.58,
        speedX: (Math.random() - 0.5) * 0.22,
        opacity: isHero ? 0.68 + depth * 0.3 : 0.34 + depth * 0.36,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: 0.22 + depth * 0.45,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.012,
        colorIndex: 0,
        variant: 'crystal',
      };
    }

    if (roll < 0.48) {
      // Smaller delicate 6-spoke micro snowflake for background depth
      return {
        x,
        y,
        size: 3 + depth * 2.4,
        speedY: 0.26 + depth * 0.42,
        speedX: (Math.random() - 0.5) * 0.18,
        opacity: 0.25 + depth * 0.38,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: 0.16 + depth * 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.018,
        colorIndex: 0,
        variant: 'micro-crystal',
      };
    }

    // Sharp tiny crisp circular white snow dots / specks
    return {
      x,
      y,
      size: 0.9 + depth * 1.45,
      speedY: 0.38 + depth * 0.68,
      speedX: (Math.random() - 0.5) * 0.16,
      opacity: 0.42 + depth * 0.54,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 0.12 + depth * 0.28,
      rotation: 0,
      rotationSpeed: 0,
      colorIndex: 0,
      variant: 'dot',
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
      if (theme === 'winter') return Math.min(84, Math.max(40, Math.floor(width / 19)));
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

    const drawCrystalFlake = (
      r: number,
      doubleBranch: boolean,
      lineWidth: number
    ) => {
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Inner crisp hexagon ring for larger flakes
      if (doubleBranch && r >= 8.5) {
        const innerR = r * 0.24;
        ctx.beginPath();
        for (let i = 0; i < 6; i += 1) {
          const angle = (Math.PI / 3) * i;
          const hx = Math.cos(angle) * innerR;
          const hy = Math.sin(angle) * innerR;
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.stroke();
      }

      // 6 main radial arms with angled crystalline V-branches
      const branchAngle = Math.PI / 3.4;
      for (let i = 0; i < 6; i += 1) {
        ctx.save();
        ctx.rotate((Math.PI / 3) * i);

        // Main arm
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.stroke();

        // Outer V-branch
        const b1Pos = r * 0.64;
        const b1Len = r * 0.28;
        ctx.beginPath();
        ctx.moveTo(-Math.sin(branchAngle) * b1Len, -b1Pos - Math.cos(branchAngle) * b1Len);
        ctx.lineTo(0, -b1Pos);
        ctx.lineTo(Math.sin(branchAngle) * b1Len, -b1Pos - Math.cos(branchAngle) * b1Len);
        ctx.stroke();

        // Secondary inner V-branch for detailed foreground flakes
        if (doubleBranch) {
          const b2Pos = r * 0.4;
          const b2Len = r * 0.22;
          ctx.beginPath();
          ctx.moveTo(-Math.sin(branchAngle) * b2Len, -b2Pos - Math.cos(branchAngle) * b2Len);
          ctx.lineTo(0, -b2Pos);
          ctx.lineTo(Math.sin(branchAngle) * b2Len, -b2Pos - Math.cos(branchAngle) * b2Len);
          ctx.stroke();
        }

        ctx.restore();
      }
    };

    const drawSnowflake = (p: Particle) => {
      if (p.variant === 'dot') {
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(226, 240, 255, 0.7)';
        ctx.shadowBlur = 2.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.strokeStyle = '#ffffff';
      ctx.shadowColor = 'rgba(255, 255, 255, 0.45)';
      ctx.shadowBlur = p.variant === 'crystal' && p.size > 9 ? 3.5 : 1.5;

      if (p.variant === 'crystal') {
        const lineWidth = Math.max(0.85, p.size * 0.095);
        drawCrystalFlake(p.size, p.size >= 7.8, lineWidth);
      } else {
        drawCrystalFlake(p.size, false, Math.max(0.65, p.size * 0.12));
      }

      ctx.restore();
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
