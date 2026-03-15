import React from 'react';
import { motion } from 'framer-motion';

interface Floating3DElementProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  rotateRange?: number;
}

export const Floating3DElement: React.FC<Floating3DElementProps> = ({
  children,
  delay = 0,
  duration = 6,
  className = '',
  rotateRange = 15,
}) => (
  <motion.div
    style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
    animate={{
      y: [0, -20, 0],
      rotateX: [-rotateRange / 2, rotateRange / 2, -rotateRange / 2],
      rotateY: [-rotateRange, rotateRange, -rotateRange],
      rotateZ: [-3, 3, -3],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
    className={className}
  >
    {children}
  </motion.div>
);
