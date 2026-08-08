import { type RefObject } from 'react';

interface ScrollVideoStageProps {
  videoRef: RefObject<HTMLVideoElement>;
}

/**
 * Presentational "display case" frame around the scroll-scrubbed video.
 * Playback is entirely driven by useScrollScrubVideo in the parent —
 * this component never calls .play()/.pause() itself.
 */
export function ScrollVideoStage({ videoRef }: ScrollVideoStageProps) {
  return (
    <div className="relative mx-auto w-full max-w-md md:max-w-lg">
      <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,rgba(212,162,76,0.15),transparent_65%)] blur-2xl" />

      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-gold/15 bg-wine shadow-[0_50px_140px_-30px_rgba(0,0,0,0.85)]">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/pizza-box.mp4"
          muted
          playsInline
          preload="metadata"
          aria-label="Caixa de pizza premium se abrindo, controlada pela rolagem da página"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-charcoal/10" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-cream/5" />
      </div>

      <p className="mt-5 text-center font-grotesk text-[11px] uppercase tracking-[0.3em] text-cream/40 md:hidden">
        Role para abrir a caixa
      </p>
    </div>
  );
}
