
import React from 'react';
import { motion, Variants } from 'framer-motion';

interface AnimationWrapperProps {
  children: React.ReactNode;
  animation?: string; // Relaxed type to accept string from config
  delay?: number;
  duration?: number;
  enable?: boolean; 
  className?: string;
}

const variants: Record<string, Variants> = {
  'fade-up': { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
  'slide-up': { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }, // Alias
  'scale-up': { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } },
  'zoom-in': { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }, // Alias for scale-up
  'slide-right': { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } },
  'slide-left': { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } },
  'fade': { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  'none': { hidden: {}, visible: {} }
};

const AnimationWrapper: React.FC<AnimationWrapperProps> = ({ 
  children, 
  animation = 'fade-up', 
  delay = 0, 
  duration = 0.6, 
  enable = true,
  className = ""
}) => {
  if (!enable || animation === 'none') return <div className={className}>{children}</div>;

  // Map incoming animation names if needed or fallback
  const variantKey = variants[animation] ? animation : 'fade-up';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: "easeOut" }}
      variants={variants[variantKey]}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimationWrapper;
