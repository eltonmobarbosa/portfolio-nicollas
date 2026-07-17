import { consultant, navLinks } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-moss py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 text-center sm:px-8">
        <p className="font-display text-xl uppercase tracking-[0.3em]">
          Nicollas{' '}
          <span className="text-champagne">Andrius</span>
        </p>

        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs uppercase tracking-[0.14em] text-sage transition-colors hover:text-champagne"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-xs leading-relaxed text-sage/70">
          <p>
            {consultant.fullName} · {consultant.role}
          </p>
          <p className="mt-1">
            <a
              href={consultant.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-champagne"
            >
              {consultant.address}
            </a>
          </p>
          <p className="mt-1">
            {consultant.region} · © {new Date().getFullYear()} Todos os
            direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
