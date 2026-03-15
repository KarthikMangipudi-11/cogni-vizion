import React from 'react';
import { motion } from 'framer-motion';

export const PerspectiveGrid: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {/* 3D Perspective Grid Floor */}
    <div
      className="absolute bottom-0 left-0 right-0 h-[60%]"
      style={{
        perspective: '800px',
        perspectiveOrigin: '50% 0%',
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="w-full h-full"
        style={{
          transform: 'rotateX(65deg)',
          transformOrigin: 'top center',
          backgroundImage: `
            linear-gradient(to right, hsl(var(--primary) / 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--primary) / 0.06) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,0.8) 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,0.8) 60%, transparent 100%)',
        }}
      />
    </div>

    {/* Floating 3D rings */}
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        className="absolute"
        style={{
          top: `${20 + i * 25}%`,
          left: `${15 + i * 30}%`,
          width: 80 + i * 20,
          height: 80 + i * 20,
          perspective: '600px',
        }}
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 180, 360],
        }}
        transition={{
          duration: 12 + i * 4,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <div
          className="w-full h-full rounded-full border border-primary/10"
          style={{
            transform: `rotateX(${60 + i * 10}deg)`,
            boxShadow: `0 0 20px hsl(var(--primary) / 0.05)`,
          }}
        />
      </motion.div>
    ))}
  </div>
);
