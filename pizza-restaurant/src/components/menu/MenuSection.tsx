import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { menuItems } from '../../data/menu';
import { PizzaCard } from './PizzaCard';

gsap.registerPlugin(ScrollTrigger);

export function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll<HTMLElement>('.menu-card');
    const heading = section.querySelector<HTMLElement>('.menu-heading');
    const ctx = gsap.context(() => {
      if (heading) {
        gsap.from(heading, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 85%',
          },
        });
      }

      gsap.from(cards, {
        y: 48,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cardapio"
      className="relative bg-charcoal px-6 py-28 md:px-12 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(212,162,76,0.06),transparent_45%)]" />

      <div className="menu-heading relative mx-auto mb-16 max-w-2xl text-center md:mb-20">
        <span className="mb-4 inline-block font-grotesk text-xs uppercase tracking-[0.35em] text-gold">
          Cardápio
        </span>
        <h2 className="text-balance font-display text-4xl text-cream sm:text-5xl">
          Cada pizza, uma história de origem
        </h2>
        <p className="mt-5 font-sans text-base text-cream/60">
          Massa de fermentação natural, maturada por 48 horas, e ingredientes
          selecionados por produtores parceiros.
        </p>
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {menuItems.map((pizza, index) => (
          <PizzaCard key={pizza.id} pizza={pizza} index={index} />
        ))}
      </div>
    </section>
  );
}
