'use client';

import { useEffect, useState } from 'react';

/**
 * useScrollProgress — returns the window scroll Y position.
 * Used by the Navbar to increase border opacity on scroll.
 */
export function useScrollProgress(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrolled;
}
