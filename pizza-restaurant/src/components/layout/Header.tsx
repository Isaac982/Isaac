export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-6 py-6 md:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <span className="font-display text-xl tracking-wide text-cream">
          Fornello
        </span>
        <nav className="hidden items-center gap-10 font-grotesk text-xs uppercase tracking-[0.25em] text-cream/70 md:flex">
          <a href="#cardapio" className="transition-colors hover:text-gold">
            Cardápio
          </a>
          <a href="#historia" className="transition-colors hover:text-gold">
            História
          </a>
          <a href="#contato" className="transition-colors hover:text-gold">
            Contato
          </a>
        </nav>
        <a
          href="#cardapio"
          className="rounded-full border border-cream/25 px-5 py-2 font-grotesk text-xs uppercase tracking-[0.2em] text-cream/90 transition-colors hover:border-gold/60 hover:text-gold"
        >
          Pedir
        </a>
      </div>
    </header>
  );
}
