import { useWindowDimensions } from 'react-native';

/**
 * Responsive breakpoints (same values on web and native: tablets get the wide layout too).
 * mobile < 768 ≤ tablet < 1200 ≤ desktop
 */
export const Breakpoints = { tablet: 768, desktop: 1200 } as const;

export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const isDesktop = width >= Breakpoints.desktop;
  const isTablet = width >= Breakpoints.tablet && !isDesktop;
  const isMobile = width < Breakpoints.tablet;
  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
    /** tablet or desktop: sidebar nav, multi-column layouts */
    isWide: !isMobile,
    /** card grid columns for the available width */
    columns: width < 640 ? 1 : width < 1024 ? 2 : width < 1440 ? 3 : 4,
    /** outer page padding */
    gutter: isMobile ? 16 : 24,
  };
}

/** Max content widths: pick one per screen type. */
export const ContentWidth = { narrow: 560, medium: 840, wide: 1280 } as const;
export type ContentWidthKey = keyof typeof ContentWidth | 'full';
