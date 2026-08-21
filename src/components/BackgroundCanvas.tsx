import React, { useEffect, useRef } from 'react';

interface BackgroundCanvasProps {
  currentSection: number;
  isEnvelopeOpen: boolean;
  isProposalAccepted: boolean;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  targetAlpha: number;
  color: string;
  pulseSpeed: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export const BackgroundCanvas: React.FC<BackgroundCanvasProps> = ({
  currentSection,
  isEnvelopeOpen,
  isProposalAccepted,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const sparksRef = useRef<Spark[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Color Palette
    const colors = [
      'rgba(212, 175, 55, ',  // Gold
      'rgba(243, 229, 171, ', // Light Gold
      'rgba(234, 227, 217, ', // Ivory
      'rgba(200, 138, 138, ', // Dusty Rose
    ];

    // Initialize 80 floating particles
    const particleCount = window.innerWidth < 640 ? 45 : 80;
    particlesRef.current = Array.from({ length: particleCount }, () => {
      const baseColor = colors[Math.floor(Math.random() * colors.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 0.5,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -Math.random() * 0.45 - 0.15,
        alpha: Math.random() * 0.6 + 0.1,
        targetAlpha: Math.random() * 0.7 + 0.1,
        color: baseColor,
        pulseSpeed: 0.005 + Math.random() * 0.015,
      };
    });

    let frameCount = 0;

    // Trigger celebration fireworks when proposal is accepted
    const triggerCelebrationSparks = () => {
      if (sparksRef.current.length > 250) return; // limit count
      const sparkColors = ['#d4af37', '#f3e5ab', '#ffffff', '#e0b0b0', '#c88a8a'];
      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < 40; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 1.5;
        sparksRef.current.push({
          x: cx + (Math.random() - 0.5) * 100,
          y: cy + (Math.random() - 0.5) * 100,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 60 + Math.random() * 60,
          color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
          size: Math.random() * 3 + 1,
        });
      }
    };

    const render = () => {
      frameCount++;
      ctx.clearRect(0, 0, width, height);

      // Section-based background ambient warmth
      let bgGradient: CanvasGradient;
      if (!isEnvelopeOpen) {
        // Screen 01 Envelope closed - Very deep near black
        bgGradient = ctx.createRadialGradient(
          width / 2, height / 2, 10,
          width / 2, height / 2, Math.max(width, height) * 0.8
        );
        bgGradient.addColorStop(0, '#0e0e14');
        bgGradient.addColorStop(1, '#050508');
      } else if (isProposalAccepted) {
        // Screen 11 Celebration - Champagne Warm Glow
        bgGradient = ctx.createRadialGradient(
          width / 2, height * 0.4, 50,
          width / 2, height / 2, Math.max(width, height)
        );
        bgGradient.addColorStop(0, '#1c1722');
        bgGradient.addColorStop(0.5, '#121118');
        bgGradient.addColorStop(1, '#0a0a0d');

        if (frameCount % 45 === 0) {
          triggerCelebrationSparks();
        }
      } else if (currentSection === 3) {
        // Screen 03 (The Date) - Light Beam Accent
        bgGradient = ctx.createRadialGradient(
          width / 2, height / 2, 50,
          width / 2, height / 2, width * 0.6
        );
        bgGradient.addColorStop(0, '#1a1824');
        bgGradient.addColorStop(1, '#0a0a0d');
      } else if (currentSection === 7) {
        // Screen 07 (Ihsaan) - Heartbeat Constellation Aura
        const pulse = Math.sin(frameCount * 0.05) * 40;
        bgGradient = ctx.createRadialGradient(
          width / 2, height / 2, 20 + pulse,
          width / 2, height / 2, width * 0.7
        );
        bgGradient.addColorStop(0, '#181424');
        bgGradient.addColorStop(1, '#0a0a0d');
      } else {
        // Default warm dark luxury background
        bgGradient = ctx.createRadialGradient(
          width / 2, height / 3, 100,
          width / 2, height / 2, Math.max(width, height)
        );
        bgGradient.addColorStop(0, '#121219');
        bgGradient.addColorStop(1, '#0a0a0d');
      }

      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // Render Floating Dust Particles
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Reset if out of screen bounds
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Alpha breathing effect
        p.alpha += (p.targetAlpha - p.alpha) * p.pulseSpeed;
        if (Math.abs(p.targetAlpha - p.alpha) < 0.02) {
          p.targetAlpha = Math.random() * 0.7 + 0.1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha.toFixed(2)})`;
        ctx.shadowBlur = p.size * 4;
        ctx.shadowColor = 'rgba(212, 175, 55, 0.4)';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Render Sparks for Celebration Fireworks
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.05; // gravity
        s.life++;

        const progress = s.life / s.maxLife;
        const currentAlpha = 1 - progress;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = currentAlpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.fill();
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;

        if (s.life >= s.maxLife) {
          sparksRef.current.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [currentSection, isEnvelopeOpen, isProposalAccepted]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
    />
  );
};
