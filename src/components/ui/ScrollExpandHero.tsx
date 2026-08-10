'use client';

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  ReactNode,
} from 'react';
import { motion } from 'framer-motion';

interface ScrollExpandHeroProps {
  /** Video source URL for the expanding center box */
  videoSrc: string;
  /** Poster image for the video element */
  videoPoster?: string;
  /** Fullscreen background image behind the expanding video */
  bgImageSrc: string;
  /** Dark overlay opacity on the background (0–1). Default: 0.5 */
  bgOverlayOpacity?: number;
  /** Content rendered over the hero (heading, CTA, etc.) */
  children?: ReactNode;
}

const ScrollExpandHero = ({
  videoSrc,
  videoPoster,
  bgImageSrc,
  bgOverlayOpacity = 0.5,
  children,
}: ScrollExpandHeroProps) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState<boolean>(false);
  const [touchStartY, setTouchStartY] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [viewportSize, setViewportSize] = useState({ w: 1920, h: 1080 });

  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Detect mobile + track viewport dimensions for fullscreen expansion
  useEffect(() => {
    const updateViewport = (): void => {
      setIsMobile(window.innerWidth < 768);
      setViewportSize({ w: window.innerWidth, h: window.innerHeight });
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  // Scroll / touch handlers
  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (mediaFullyExpanded && e.deltaY < 0 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        e.preventDefault();
      } else if (!mediaFullyExpanded) {
        e.preventDefault();
        const scrollDelta = e.deltaY * 0.0009;
        setScrollProgress((prev) => {
          const newProgress = Math.min(Math.max(prev + scrollDelta, 0), 1);
          if (newProgress >= 1) {
            setMediaFullyExpanded(true);
          }
          return newProgress;
        });
      }
    },
    [mediaFullyExpanded]
  );

  const handleTouchStart = useCallback((e: TouchEvent) => {
    setTouchStartY(e.touches[0].clientY);
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!touchStartY) return;

      const touchY = e.touches[0].clientY;
      const deltaY = touchStartY - touchY;

      if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        e.preventDefault();
      } else if (!mediaFullyExpanded) {
        e.preventDefault();
        const scrollFactor = deltaY < 0 ? 0.008 : 0.005;
        const scrollDelta = deltaY * scrollFactor;
        setScrollProgress((prev) => {
          const newProgress = Math.min(Math.max(prev + scrollDelta, 0), 1);
          if (newProgress >= 1) {
            setMediaFullyExpanded(true);
          }
          return newProgress;
        });
        setTouchStartY(touchY);
      }
    },
    [mediaFullyExpanded, touchStartY]
  );

  const handleTouchEnd = useCallback((): void => {
    setTouchStartY(0);
  }, []);

  const handleScroll = useCallback((): void => {
    if (!mediaFullyExpanded) {
      window.scrollTo(0, 0);
    }
  }, [mediaFullyExpanded]);

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleWheel, handleScroll, handleTouchStart, handleTouchMove, handleTouchEnd]);

  // ── Expansion math ──
  // Initial compact box dimensions
  const initialW = isMobile ? 260 : 320;
  const initialH = isMobile ? 320 : 400;

  // At scrollProgress=1 → full viewport (no margins)
  const mediaWidth = initialW + scrollProgress * (viewportSize.w - initialW);
  const mediaHeight = initialH + scrollProgress * (viewportSize.h - initialH);

  // Border radius: 16px → 0 as it approaches fullscreen
  const borderRadius = Math.max(16 * (1 - scrollProgress * 1.2), 0);

  // Box shadow fades out as box fills screen
  const shadowOpacity = Math.max(0.4 - scrollProgress * 0.5, 0);

  // Content fades out quickly — fully gone by ~40% scroll progress
  const contentOpacity = Math.max(1 - scrollProgress * 2.8, 0);
  const contentVisible = contentOpacity > 0.01;

  // Unexpanded top Y position (176px top padding + half video height) so top edge of video aligns at Y=176px (floating logo above)
  const baseTop = isMobile ? 150 + initialH / 2 : 176 + initialH / 2;
  const targetTop = viewportSize.h / 2;
  const currentTop = baseTop + scrollProgress * (targetTop - baseTop);

  return (
    <div
      ref={sectionRef}
      className="overflow-x-hidden"
    >
      <section className="relative flex flex-col items-center justify-start min-h-[100dvh]">
        <div className="relative w-full flex flex-col items-center min-h-[100dvh]">
          {/* Fullscreen background image */}
          <motion.div
            className="absolute inset-0 z-0 h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 - scrollProgress }}
            transition={{ duration: 0.1 }}
          >
            <img
              src={bgImageSrc}
              alt="Tales & Spirits background"
              className="w-full h-full object-cover"
              style={{ minHeight: '100vh' }}
            />
            {/* Dark overlay for readability */}
            <div
              className="absolute inset-0"
              style={{ backgroundColor: `rgba(0, 0, 0, ${bgOverlayOpacity})` }}
            />
          </motion.div>

          <div className="w-full flex flex-col items-center justify-start relative z-10">
            {/* Full-height viewport container */}
            <div className="flex flex-col items-center justify-start w-full min-h-[100dvh] relative">
              {/* Expanding video box — grows to fill entire viewport */}
              <div
                className="absolute z-0 left-1/2 overflow-hidden"
                style={{
                  top: `${currentTop}px`,
                  width: `${mediaWidth}px`,
                  height: `${mediaHeight}px`,
                  maxWidth: '100vw',
                  maxHeight: '100vh',
                  transform: 'translate(-50%, -50%)',
                  borderRadius: `${borderRadius}px`,
                  boxShadow: shadowOpacity > 0
                    ? `0px 0px 50px rgba(0, 0, 0, ${shadowOpacity})`
                    : 'none',
                  willChange: 'top, width, height, border-radius',
                }}
              >
                <div className="relative w-full h-full pointer-events-none">
                  <video
                    src={videoSrc}
                    poster={videoPoster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover"
                    style={{ borderRadius: `${borderRadius}px` }}
                    controls={false}
                    disablePictureInPicture
                  />
                  {/* Video overlay — fades as it expands */}
                  <motion.div
                    className="absolute inset-0 bg-black/30"
                    style={{ borderRadius: `${borderRadius}px` }}
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: Math.max(0.5 - scrollProgress * 0.5, 0) }}
                    transition={{ duration: 0.15 }}
                  />
                </div>
              </div>

              {/* Hero content — fades out as user scrolls, fully gone before fullscreen */}
              <div
                className="relative z-10 flex flex-col items-center justify-start w-full h-full px-4 sm:px-6 lg:px-8 pt-36 lg:pt-44 pb-6 lg:pb-8"
                style={{
                  opacity: contentOpacity,
                  visibility: contentVisible ? 'visible' : 'hidden',
                  pointerEvents: contentVisible ? 'auto' : 'none',
                  willChange: 'opacity',
                }}
              >
                {children}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollExpandHero;
