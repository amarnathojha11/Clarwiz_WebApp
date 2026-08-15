import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop component:
 * 1. Sets history.scrollRestoration to 'manual' so page refreshes always start at the top.
 * 2. Scrolls to top on initial page load / refresh.
 * 3. Scrolls to top on route changes (unless navigating to a specific #hash anchor).
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  // Disable automatic browser scroll restoration on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Ensure scroll position is reset on page refresh / unload
    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    // Initial mount scroll to top
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  // Scroll to top or target anchor on route change
  useLayoutEffect(() => {
    if (hash) {
      // If navigating to an anchor like #solution or #integrations, scroll to it
      const targetElement = document.getElementById(hash.replace('#', ''));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    // Default: scroll directly to the top
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior,
    });
  }, [pathname, hash]);

  return null;
}
