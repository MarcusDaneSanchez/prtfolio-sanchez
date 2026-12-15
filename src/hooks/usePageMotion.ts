import { useEffect, useState } from 'react';

const PRELOADER_MIN_DURATION = 1400;

export const usePageMotion = () => {
  const [isReady, setIsReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', updatePreference);
      return () => mediaQuery.removeEventListener('change', updatePreference);
    }

    mediaQuery.addListener(updatePreference);
    return () => mediaQuery.removeListener(updatePreference);
  }, []);

  useEffect(() => {
    const startTime = performance.now();
    let timeoutId: number | undefined;
    let loadHandler: (() => void) | undefined;

    const finishLoading = () => {
      const elapsed = performance.now() - startTime;
      const remaining = reducedMotion ? 0 : Math.max(PRELOADER_MIN_DURATION - elapsed, 0);

      timeoutId = window.setTimeout(() => {
        setIsReady(true);
      }, remaining);
    };

    if (document.readyState === 'complete') {
      finishLoading();
    } else {
      loadHandler = () => {
        finishLoading();
        window.removeEventListener('load', loadHandler as EventListener);
      };

      window.addEventListener('load', loadHandler, { once: true });
    }

    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }

      if (loadHandler) {
        window.removeEventListener('load', loadHandler as EventListener);
      }
    };
  }, [reducedMotion]);

  return { isReady, reducedMotion };
};