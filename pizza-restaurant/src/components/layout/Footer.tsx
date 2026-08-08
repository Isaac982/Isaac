export function Footer() {
  return (
    <footer id="contato" className="border-t border-cream/10 bg-charcoal px-6 py-16 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <span className="font-display text-2xl text-cream">Fornello</span>
          <p className="mt-3 max-w-xs font-sans text-sm text-cream/50">
            Pizza artesanal, forno a lenha e ingredientes que contam uma história em cada fatia.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 font-sans text-sm text-cream/60 sm:grid-cols-3">
          <div>
            <p className="mb-3 font-grotesk text-[11px] uppercase tracking-[0.25em] text-gold/80">
              Visite
            </p>
            <p>Rua dos Sabores, 210</p>
            <p>São Paulo, SP</p>
          </div>
          <div>
            <p className="mb-3 font-grotesk text-[11px] uppercase tracking-[0.25em] text-gold/80">
              Horário
            </p>
            <p>Ter – Dom</p>
            <p>18h às 23h30</p>
          </div>
          <div>
            <p className="mb-3 font-grotesk text-[11px] uppercase tracking-[0.25em] text-gold/80">
              Contato
            </p>
            <p>(11) 4002-8922</p>
            <p>ola@fornello.com.br</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-cream/10 pt-6 font-sans text-xs text-cream/30">
        © {new Date().getFullYear()} Fornello. Todos os direitos reservados.
      </div>
    </footer>
  );
}
