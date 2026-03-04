import React from 'react';
import { motion } from 'framer-motion';

interface FloatingOrbProps {
  color: 'primary' | 'secondary' | 'accent';
  size?: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
}

const colorMap = {
  primary: 'var(--primary)',
  secondary: 'var(--secondary)',
  accent: 'var(--accent)',
};

export const FloatingOrb: React.FC<FloatingOrbProps> = ({
  color,
  size = 300,
  top,
  left,
  right,
  bottom,
  delay = 0,
}) => (
  <motion.div
    className="absolute pointer-events-none z-0"
    style={{ top, left, right, bottom, width: size, height: size }}
    animate={{
      y: [0, -30, 0],
      x: [0, 15, 0],
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  >
    <div
      className="w-full h-full rounded-full blur-[100px] opacity-15"
      style={{ background: `hsl(${colorMap[color]})` }}
    />
  </motion.div>
);
