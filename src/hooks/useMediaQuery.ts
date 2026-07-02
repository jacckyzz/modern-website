import { useSyncExternalStore } from 'react';

/**
 * Custom hook to track media query matches
 * Useful for responsive design and mobile-first approach
 */
const getServerSnapshot = (): boolean => false;

export const useMediaQuery = (query: string): boolean => {
  const subscribe = (callback: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
  };

  const getSnapshot = (): boolean => window.matchMedia(query).matches;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};

/**
 * Hook to check if viewport is mobile
 */
export const useIsMobile = (): boolean => {
  return useMediaQuery('(max-width: 768px)');
};

/**
 * Hook to check if viewport is tablet or larger
 */
export const useIsTablet = (): boolean => {
  return useMediaQuery('(min-width: 768px)');
};

/**
 * Hook to check if viewport is desktop or larger
 */
export const useIsDesktop = (): boolean => {
  return useMediaQuery('(min-width: 1024px)');
};
