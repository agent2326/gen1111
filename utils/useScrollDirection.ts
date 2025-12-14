
import { useState, useEffect } from 'react';

type ScrollDirection = 'up' | 'down' | 'none';

const THRESHOLD = 15; // Increased threshold for stability

export const useScrollDirection = (): ScrollDirection => {
  const [scrollDir, setScrollDir] = useState<ScrollDirection>('up');
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // 1. Ignore small scroll movements to avoid "jitter"
      if (Math.abs(currentScrollY - lastScrollY) < THRESHOLD) {
        return;
      }
      
      // 2. If at the very top (less than 100px), always show Navbar
      if (currentScrollY < 100) {
        setScrollDir('up');
      } 
      // 3. Determine scroll direction
      else {
        const newDir: ScrollDirection = currentScrollY > lastScrollY
            ? 'down' // Scrolling down
            : 'up';  // Scrolling up

        setScrollDir(newDir);
      }
      
      setLastScrollY(currentScrollY > 0 ? currentScrollY : 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return scrollDir;
};
