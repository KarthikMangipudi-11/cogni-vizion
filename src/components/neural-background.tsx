import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  connections: number[];
  activation: number;
  layer: number;
}

export const NeuralBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const nodesRef = useRef<NeuralNode[]>([]);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initializeNetwork();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize neural network nodes
    const initializeNetwork = () => {
      nodesRef.current = [];
      const layers = 4;
      const nodesPerLayer = [8, 12, 8, 4];
      
      for (let layer = 0; layer < layers; layer++) {
        const nodeCount = nodesPerLayer[layer];
        const layerX = (canvas.width / (layers + 1)) * (layer + 1);
        
        for (let node = 0; node < nodeCount; node++) {
          const nodeY = (canvas.height / (nodeCount + 1)) * (node + 1);
          nodesRef.current.push({
            x: layerX + (Math.random() - 0.5) * 50,
            y: nodeY + (Math.random() - 0.5) * 30,
            vx: (Math.random() - 0.5) * 0.2,
            vy: (Math.random() - 0.5) * 0.2,
            connections: [],
            activation: Math.random(),
            layer
          });
        }
      }
      
      // Create connections between adjacent layers
      nodesRef.current.forEach((node, i) => {
        nodesRef.current.forEach((otherNode, j) => {
          if (i !== j && otherNode.layer === node.layer + 1) {
            if (Math.random() > 0.3) { // 70% connection probability
              node.connections.push(j);
            }
          }
        });
      });
    };

    // Initialize floating particles
    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < 150; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          life: Math.random() * 100,
          maxLife: 100
        });
      }
    };

    initializeNetwork();
    initParticles();

    const animate = (timestamp: number) => {
      timeRef.current = timestamp;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update neural network
      nodesRef.current.forEach((node, i) => {
        // Subtle movement
        node.x += Math.sin(timestamp * 0.001 + i) * 0.1;
        node.y += Math.cos(timestamp * 0.0015 + i) * 0.08;
        
        // Update activation with wave patterns
        node.activation = 0.3 + 0.7 * Math.sin(timestamp * 0.002 + i * 0.5);
      });
      
      // Draw neural connections
      nodesRef.current.forEach((node, i) => {
        node.connections.forEach(connectionIndex => {
          const targetNode = nodesRef.current[connectionIndex];
          if (!targetNode) return;
          
          const activation = (node.activation + targetNode.activation) / 2;
          const alpha = activation * 0.4;
          
          // Animated connection strength
          const strength = 0.5 + 0.5 * Math.sin(timestamp * 0.003 + i);
          
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(targetNode.x, targetNode.y);
          ctx.strokeStyle = `hsla(217, 91%, 60%, ${alpha * strength})`;
          ctx.lineWidth = activation * 2;
          ctx.stroke();
          
          // Data flow animation
          const progress = (timestamp * 0.001 + i) % 1;
          const flowX = node.x + (targetNode.x - node.x) * progress;
          const flowY = node.y + (targetNode.y - node.y) * progress;
          
          ctx.beginPath();
          ctx.arc(flowX, flowY, 2, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(178, 100%, 50%, ${alpha})`;
          ctx.fill();
        });
      });
      
      // Draw neural nodes
      nodesRef.current.forEach((node, i) => {
        const pulseSize = 3 + node.activation * 4;
        const alpha = 0.6 + node.activation * 0.4;
        
        // Node glow
        ctx.beginPath();
        ctx.arc(node.x, node.y, pulseSize * 2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(217, 91%, 60%, ${alpha * 0.1})`;
        ctx.fill();
        
        // Node core
        ctx.beginPath();
        ctx.arc(node.x, node.y, pulseSize, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${node.layer === 0 ? '178, 100%, 50%' : node.layer === 3 ? '270, 80%, 60%' : '217, 91%, 60%'}, ${alpha})`;
        ctx.fill();
      });
      
      // Update and draw floating particles
      particlesRef.current.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= 0.15;

        if (particle.life <= 0 || particle.x < -50 || particle.x > canvas.width + 50 || particle.y < -50 || particle.y > canvas.height + 50) {
          particlesRef.current[index] = {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            life: particle.maxLife,
            maxLife: particle.maxLife
          };
        }

        const alpha = (particle.life / particle.maxLife) * 0.4;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(217, 91%, 60%, ${alpha})`;
        ctx.fill();
      });

      // Draw particle connections
      particlesRef.current.forEach((particle, i) => {
        particlesRef.current.slice(i + 1, i + 6).forEach(otherParticle => {
          const distance = Math.sqrt(
            Math.pow(particle.x - otherParticle.x, 2) + 
            Math.pow(particle.y - otherParticle.y, 2)
          );

          if (distance < 80) {
            const alpha = (1 - distance / 80) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `hsla(178, 100%, 40%, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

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
      <div className="fixed inset-0 neural-bg pointer-events-none z-10" />
      
      {/* Additional gradient overlays */}
      <div className="fixed inset-0 pointer-events-none z-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </>
  );
};