import { useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { ScrollVideoStage } from './ScrollVideoStage';
import { useScrollScrubVideo } from '../../hooks/useScrollScrubVideo';

export function Hero() {
  const stageRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [boxOpen, setBoxOpen] = useState(false);

  useScrollScrubVideo(stageRef, videoRef, {
    scrollDistance: '+=3200',
    onComplete: setBoxOpen,
  });

  return (
    <section
      ref={stageRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-charcoal"
    >
      <div className="pointer-events-none absolute inset-0 bg-grain" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,rgba(232,106,51,0.16),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_85%,rgba(198,54,43,0.12),transparent_50%)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col-reverse items-center gap-14 px-6 py-28 md:flex-row md:items-center md:justify-between md:gap-10 md:px-12 md:py-0">
        <div className="w-full max-w-xl md:w-1/2">
          <span className="mb-6 inline-block font-grotesk text-xs uppercase tracking-[0.35em] text-gold">
            Forno a lenha · Tradição artesanal
          </span>
          <h1 className="text-balance font-display text-5xl font-medium leading-[1.05] text-cream sm:text-6xl lg:text-[4.75rem]">
            A pizza que você{' '}
            <em className="italic text-ember">estava esperando.</em>
          </h1>
          <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-cream/70 sm:text-lg">
            Ingredientes selecionados, massa irresistível e sabor de verdade em
            cada pedaço.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="primary">Pedir agora</Button>
            <Button variant="secondary">Ver cardápio</Button>
          </div>

          <p
            aria-live="polite"
            className={`mt-8 font-grotesk text-xs uppercase tracking-[0.25em] transition-opacity duration-500 ${
              boxOpen ? 'text-gold opacity-100' : 'text-cream/0 opacity-0'
            }`}
          >
            Pronta, quentinha e recém-saída do forno.
          </p>
        </div>

        <div className="w-full md:w-1/2">
          <ScrollVideoStage videoRef={videoRef} />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/40 md:flex">
        <span className="font-grotesk text-[10px] uppercase tracking-[0.3em]">
          Role para abrir
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
