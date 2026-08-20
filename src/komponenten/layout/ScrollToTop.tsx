import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop-Komponente
 * Scrollt beim Laden und bei Routenwechseln immer sicher nach ganz oben in den Heldenbereich (0, 0).
 * Falls ein Hash (z. B. #bedarfsradar) in der URL existiert, wird sanft dorthin gescrollt.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  // 1. Manuelle Scroll-Wiederherstellung sicherstellen (Browser-Standard überschreiben)
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
    } catch {
      // Ignorieren falls vom Browser blockiert
    }

    const handleBeforeUnload = () => {
      try {
        window.scrollTo(0, 0);
      } catch {
        // Fallback
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  // 2. Bei Routenwechsel oder Reload immer nach oben (oder zum Hash)
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const scrollTimer = setTimeout(() => {
        try {
          const element = document.getElementById(id);
          if (element) {
            const yOffset = -100;
            const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
          }
        } catch {
          window.scrollTo(0, 0);
        }
      }, 150);

      return () => clearTimeout(scrollTimer);
    } else {
      // Standardkonformes, fehlerfreies Scrollen nach ganz oben (0, 0)
      window.scrollTo(0, 0);
      
      const timer = setTimeout(() => {
        window.scrollTo(0, 0);
      }, 20);

      return () => clearTimeout(timer);
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
