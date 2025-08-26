import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
  opacity: number;
}

export const NeuralBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const createParticle = (x?: number, y?: number): Particle => {
      return {
        x: x ?? Math.random() * canvas.width,
        y: y ?? Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        life: Math.random() * 300 + 100,
        maxLife: Math.random() * 300 + 100,
        size: Math.random() * 3 + 1,
        hue: Math.random() * 360,
        opacity: Math.random() * 0.8 + 0.2
      };
    };

    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < 200; i++) {
        particlesRef.current.push(createParticle());
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = (timestamp: number) => {
      timeRef.current = timestamp;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particlesRef.current.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= 0.8;
        
        // Add subtle wave motion
        particle.x += Math.sin(timestamp * 0.001 + index * 0.1) * 0.3;
        particle.y += Math.cos(timestamp * 0.0008 + index * 0.1) * 0.2;
        
        // Color cycling
        particle.hue = (particle.hue + 0.5) % 360;
        
        // Respawn particle if it dies or goes off screen
        if (particle.life <= 0 || 
            particle.x < -50 || particle.x > canvas.width + 50 || 
            particle.y < -50 || particle.y > canvas.height + 50) {
          particlesRef.current[index] = createParticle();
        }

        // Calculate alpha based on life
        const lifeRatio = particle.life / particle.maxLife;
        const alpha = lifeRatio * particle.opacity * 0.6;
        
        // Draw particle glow
        const glowSize = particle.size * 3;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${particle.hue}, 70%, 60%, ${alpha * 0.1})`;
        ctx.fill();
        
        // Draw particle core
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${particle.hue}, 80%, 70%, ${alpha})`;
        ctx.fill();
        
        // Add sparkle effect for some particles
        if (Math.random() > 0.98) {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${particle.hue}, 100%, 90%, ${alpha * 0.8})`;
          ctx.fill();
        }
      });

      // Draw connections between nearby particles
      particlesRef.current.forEach((particle, i) => {
        particlesRef.current.slice(i + 1, i + 8).forEach(otherParticle => {
          const distance = Math.sqrt(
            Math.pow(particle.x - otherParticle.x, 2) + 
            Math.pow(particle.y - otherParticle.y, 2)
          );

          if (distance < 120) {
            const connectionAlpha = (1 - distance / 120) * 0.15;
            const avgHue = (particle.hue + otherParticle.hue) / 2;
            
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `hsla(${avgHue}, 60%, 50%, ${connectionAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        });
      });

      // Add floating energy orbs
      const orbCount = 5;
      for (let i = 0; i < orbCount; i++) {
        const orbX = canvas.width * 0.5 + Math.sin(timestamp * 0.0008 + i * 2) * (canvas.width * 0.3);
        const orbY = canvas.height * 0.5 + Math.cos(timestamp * 0.0006 + i * 1.5) * (canvas.height * 0.2);
        const orbHue = (timestamp * 0.05 + i * 72) % 360;
        const orbSize = 8 + Math.sin(timestamp * 0.003 + i) * 4;
        
        // Orb glow
        ctx.beginPath();
        ctx.arc(orbX, orbY, orbSize * 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${orbHue}, 80%, 60%, 0.05)`;
        ctx.fill();
        
        // Orb core
        ctx.beginPath();
        ctx.arc(orbX, orbY, orbSize, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${orbHue}, 90%, 70%, 0.3)`;
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    initParticles();
    animate(0);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: 'transparent' }}
      />
      <div className="fixed inset-0 particle-bg pointer-events-none z-10" />
      
      {/* Dynamic gradient overlays */}
      <div className="fixed inset-0 pointer-events-none z-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-cyan-500/5 to-green-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-pink-500/5 to-orange-500/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </>
  );
};