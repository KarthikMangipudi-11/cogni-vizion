import React from 'react';
import { motion } from 'framer-motion';

interface HolographicBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const HolographicBadge: React.FC<HolographicBadgeProps> = ({ children, className = '' }) => (
  <motion.div
    whileHover={{
      scale: 1.08,
      rotateX: 10,
      rotateY: -5,
      boxShadow: '0 20px 40px hsl(var(--primary) / 0.3), 0 0 60px hsl(var(--primary) / 0.1)',
    }}
    style={{ perspective: '600px', transformStyle: 'preserve-3d' }}
    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full 
      bg-gradient-to-r from-primary/15 via-secondary/10 to-accent/15 
      border border-primary/25 backdrop-blur-xl cursor-default
      shadow-[0_4px_20px_hsl(var(--primary)/0.15),inset_0_1px_0_hsl(var(--foreground)/0.05)]
      ${className}`}
  >
    {children}
  </motion.div>
);
