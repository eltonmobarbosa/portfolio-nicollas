import { useEffect, useState } from 'react'
import {
  consultant,
  navLinks,
  announcement,
  whatsappLink,
  defaultWhatsappMessage,
} from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Faixa de anúncio, como no modelo de referência */}
      <p className="bg-champagne px-4 py-1.5 text-center text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-deep">
        {announcement}
      </p>

      <div
        className={`transition-colors duration-300 ${
          scrolled || menuOpen
            ? 'bg-deep/95 backdrop-blur-md shadow-lg shadow-deep/40'
            : 'bg-deep/60 backdrop-blur-sm'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          {/* Logo tipográfico */}
          <a href="#inicio" className="group text-center leading-none">
            <span className="block font-display text-lg uppercase tracking-[0.3em] text-ivory transition-colors group-hover:text-champagne">
              Nicollas
            </span>
            <span className="mt-1 block text-[0.55rem] uppercase tracking-[0.42em] text-champagne">
              Andrius
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-sage transition-colors hover:text-champagne"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noreferrer"
                className="border border-champagne/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-champagne transition-colors hover:bg-champagne hover:text-deep"
              >
                Agende uma visita
              </a>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-0.5 w-6 bg-ivory transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span className={`h-0.5 w-6 bg-ivory transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span
              className={`h-0.5 w-6 bg-ivory transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </button>
        </nav>

        {menuOpen && (
          <ul className="space-y-1 border-t border-moss bg-deep/95 px-5 pb-6 pt-3 backdrop-blur-md md:hidden">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-3 text-sm uppercase tracking-[0.14em] text-sage transition-colors hover:bg-moss hover:text-champagne"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noreferrer"
                className="block bg-champagne px-5 py-3.5 text-center text-sm font-semibold uppercase tracking-[0.14em] text-deep"
              >
                Agende uma visita
              </a>
            </li>
          </ul>
        )}
      </div>
    </header>
  )
}
