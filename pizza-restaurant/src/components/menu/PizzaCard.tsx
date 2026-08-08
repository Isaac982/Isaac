import type { PizzaItem } from '../../types/menu';

interface PizzaCardProps {
  pizza: PizzaItem;
  index: number;
}

export function PizzaCard({ pizza, index }: PizzaCardProps) {
  return (
    <article
      className="menu-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-cream/10 bg-wine/40 p-8 transition-colors duration-500 hover:border-gold/40"
      data-index={index}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-molten/0 blur-3xl transition-colors duration-500 group-hover:bg-molten/10" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl text-cream">{pizza.name}</h3>
          {pizza.tag && (
            <span className="whitespace-nowrap rounded-full border border-gold/30 px-3 py-1 font-grotesk text-[10px] uppercase tracking-[0.2em] text-gold">
              {pizza.tag}
            </span>
          )}
        </div>

        <p className="mt-4 font-sans text-sm leading-relaxed text-cream/60">
          {pizza.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {pizza.ingredients.map((ingredient) => (
            <li
              key={ingredient}
              className="rounded-full bg-charcoal/60 px-3 py-1 font-grotesk text-[10px] uppercase tracking-wider text-cream/45"
            >
              {ingredient}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-8 flex items-center justify-between border-t border-cream/10 pt-6">
        <span className="font-display text-xl text-gold">{pizza.price}</span>
        <button className="rounded-full bg-cream/5 px-5 py-2.5 font-grotesk text-[11px] uppercase tracking-[0.2em] text-cream/80 transition-all duration-300 hover:bg-gradient-to-r hover:from-ember hover:to-molten hover:text-cream">
          Adicionar ao pedido
        </button>
      </div>
    </article>
  );
}
