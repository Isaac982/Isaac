import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseScrollScrubVideoOptions {
  /**
   * How much extra scroll distance (in px, or GSAP relative string like '+=3000')
   * the pinned stage should occupy while the video timeline plays.
   */
  scrollDistance?: string;
  /** Smoothing factor for the RAF interpolation loop, 0–1. Lower = smoother/slower. */
  smoothing?: number;
  /** Called once the video timeline reaches (or returns to) its very end. */
  onComplete?: (atEnd: boolean) => void;
}

/**
 * Pins `containerRef` in place and maps scroll progress across `scrollDistance`
 * onto the 0–duration timeline of the <video> in `videoRef`. Scrolling down
 * plays the video forward; scrolling up reverses it. A requestAnimationFrame
 * loop lerps toward the scroll-derived target time so seeking stays smooth
 * even on fast or janky scroll input.
 */
export function useScrollScrubVideo(
  containerRef: RefObject<HTMLElement>,
  videoRef: RefObject<HTMLVideoElement>,
  options: UseScrollScrubVideoOptions = {}
) {
  const { scrollDistance = '+=3200', smoothing = 0.22, onComplete } = options;
  const motion = useRef({ target: 0, current: 0 });

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    let trigger: ScrollTrigger | undefined;
    let rafId = 0;
    let lastReportedEnd: boolean | null = null;

    const startScrub = () => {
      const duration = video.duration;
      if (!duration || Number.isNaN(duration)) return;

      video.pause();

      trigger = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: scrollDistance,
        pin: true,
        anticipatePin: 1,
        scrub: 0.5,
        onUpdate: (self) => {
          motion.current.target = self.progress * duration;
          const atEnd = self.progress >= 0.999;
          const atStart = self.progress <= 0.001;
          const flag = atEnd ? true : atStart ? false : null;
          if (flag !== null && flag !== lastReportedEnd) {
            lastReportedEnd = flag;
            onComplete?.(flag);
          }
        },
      });

      const tick = () => {
        const m = motion.current;
        m.current += (m.target - m.current) * smoothing;
        if (Math.abs(m.current - video.currentTime) > 0.015) {
          try {
            video.currentTime = m.current;
          } catch {
            /* seeking before ready; ignore and retry next frame */
          }
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    if (video.readyState >= 1) {
      startScrub();
    } else {
      video.addEventListener('loadedmetadata', startScrub, { once: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      trigger?.kill();
      video.removeEventListener('loadedmetadata', startScrub);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, videoRef, scrollDistance, smoothing]);
}
