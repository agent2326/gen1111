
import React from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

const TiltCard: React.FC<{ children: React.ReactNode, className?: string, enableTilt: boolean }> = ({ children, className, enableTilt }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const springConfig = { damping: 20, stiffness: 300, mass: 1 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if ('ontouchstart' in window) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(((mouseX / width) - 0.5) * 200);
    y.set(((mouseY / height) - 0.5) * 200);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };
  
  if (!enableTilt) {
      return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        perspective: 1000, 
        touchAction: 'none' 
      }}
    >
      <motion.div
        style={{ rotateX: springRotateX, rotateY: springRotateY }}
        className="w-full h-full relative"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default TiltCard;
