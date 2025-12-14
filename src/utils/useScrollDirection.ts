
import { useState, useEffect } from 'react';

type ScrollDirection = 'up' | 'down' | 'none';

const THRESHOLD = 15;

export const useScrollDirection = (targetWindow?: Window | null): ScrollDirection => {
  const [scrollDir, setScrollDir] = useState<ScrollDirection>('up');
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    // Default to global window if no target is provided, but allow null to pause
    const win = targetWindow === undefined ? window : targetWindow;
    if (!win) return;

    const handleScroll = () => {
      const currentScrollY = win.scrollY;

      if (Math.abs(currentScrollY - lastScrollY) < THRESHOLD) {
        return;
      }
      
      // Always show Navbar at the very top
      if (currentScrollY < 100) {
        setScrollDir('up');
      } 
      else {
        const newDir: ScrollDirection = currentScrollY > lastScrollY
            ? 'down'
            : 'up';

        setScrollDir(newDir);
      }
      
      setLastScrollY(currentScrollY > 0 ? currentScrollY : 0);
    };

    win.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      win.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY, targetWindow]);

  return scrollDir;
};
