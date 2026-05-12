import { Logo } from "@/components/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-black px-6 py-14">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-10">
        <div className="flex flex-col gap-3">
          <Logo className="text-3xl" />
          <p className="text-sm text-[var(--color-muted)]">Viste como entrenas.</p>
        </div>

        <div className="grid flex-1 gap-8 sm:grid-cols-3 sm:gap-12 lg:max-w-2xl">
          <div>
            <h4 className="mb-3 text-[11px] uppercase tracking-[0.25em] text-[var(--color-muted)]">
              Contacto
            </h4>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a
                  href="https://wa.me/527774608675"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--color-accent)]"
                >
                  WhatsApp +52 777 460 8675
                </a>
              </li>
              <li className="text-[var(--color-muted)]">DM por WhatsApp</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-[11px] uppercase tracking-[0.25em] text-[var(--color-muted)]">
              Pago
            </h4>
            <ul className="space-y-1.5 text-sm text-[var(--color-text)]">
              <li>Transferencia · OXXO</li>
              <li>Contra entrega</li>
              <li>Apartado con 50%</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-[11px] uppercase tracking-[0.25em] text-[var(--color-muted)]">
              Envíos
            </h4>
            <ul className="space-y-1.5 text-sm text-[var(--color-text)]">
              <li>CDMX · 2–3 días</li>
              <li>Puebla · 3–4 días</li>
              <li>Otras ciudades: cotizamos</li>
            </ul>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-7xl border-t border-[var(--color-border)] pt-6 text-center text-xs text-[var(--color-muted)]">
        © {year} DUI Sports. Todos los derechos reservados.
      </p>
    </footer>
  );
}
