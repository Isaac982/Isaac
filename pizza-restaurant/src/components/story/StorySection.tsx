import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '48h', label: 'de fermentação natural' },
  { value: '450°C', label: 'no forno a lenha' },
  { value: '12', label: 'produtores parceiros' },
];

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-line', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: section, start: 'top 75%' },
      });

      gsap.from('.story-stat', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.story-stats', start: 'top 85%' },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="historia"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-cream/10 bg-wine/30 px-6 py-28 md:px-12 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(198,54,43,0.14),transparent_50%)]" />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="story-line mb-4 inline-block font-grotesk text-xs uppercase tracking-[0.35em] text-gold">
          Nossa história
        </span>
        <h2 className="story-line text-balance font-display text-4xl leading-tight text-cream sm:text-5xl">
          Nascemos da obsessão por uma única pizza perfeita.
        </h2>
        <p className="story-line mt-6 font-sans text-base leading-relaxed text-cream/60 sm:text-lg">
          Há mais de uma década, viajamos pela Itália em busca da técnica certa.
          Hoje, cada disco de massa é aberto à mão, cada molho é feito no dia e
          cada pizza sai do forno no ponto exato entre crocante e macia.
        </p>
      </div>

      <div className="story-stats relative mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6 text-center">
        {stats.map((stat) => (
          <div key={stat.label} className="story-stat">
            <p className="font-display text-3xl text-gold sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 font-grotesk text-[11px] uppercase tracking-[0.2em] text-cream/50">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
