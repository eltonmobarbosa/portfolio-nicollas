import { useState } from 'react'
import Reveal from './Reveal'
import { consultant, whatsappLink } from '../data/site'

const inputClass =
  'w-full border border-moss bg-deep px-4 py-3 text-ivory placeholder-sage/50 transition-colors focus:border-champagne focus:outline-none'

export default function Contact() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const text =
      `Olá, Nicollas! Meu nome é ${name.trim() || '...'}.\n` +
      (message.trim() ? message.trim() : 'Quero conversar com você sobre imóveis.')
    window.open(whatsappLink(text), '_blank', 'noopener')
  }

  return (
    <section
      id="contato"
      className="bg-gradient-to-br from-champagne to-bronze py-24 text-deep sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.45fr_0.55fr] lg:gap-20">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-deep/70">
            Contato
          </p>
          <h2 className="mt-5 font-display text-3xl leading-snug sm:text-4xl">
            Agende uma visita e realize o seu sonho
          </h2>
          <span aria-hidden className="mt-6 block h-px w-16 bg-deep/50" />
          <p className="mt-6 text-lg leading-relaxed text-deep/80">
            Preencha o formulário e a mensagem chega direto no WhatsApp do
            Nicollas — resposta rápida, sem robôs no caminho.
          </p>

          <ul className="mt-10 space-y-4">
            <li>
              <a
                href={whatsappLink('Olá, Nicollas! Vim pelo seu portfólio.')}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center border border-deep/40 text-deep transition-colors group-hover:bg-deep group-hover:text-champagne">
                  {/* Ícone WhatsApp */}
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
                    <path d="M12 2a10 10 0 0 0-8.66 15L2 22l5.13-1.34A10 10 0 1 0 12 2Zm0 18.1a8.07 8.07 0 0 1-4.1-1.12l-.3-.18-3.04.8.81-2.97-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.44-6.07c-.24-.12-1.43-.7-1.66-.79-.22-.08-.38-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.53.06a6.6 6.6 0 0 1-3.3-2.88c-.25-.43.25-.4.71-1.32.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.85.83-.85 2.02 0 1.2.87 2.35 1 2.51.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
                  </svg>
                </span>
                <span>
                  <span className="block text-sm text-deep/70">WhatsApp</span>
                  <span className="font-semibold">{consultant.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={consultant.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center border border-deep/40 text-deep transition-colors group-hover:bg-deep group-hover:text-champagne">
                  {/* Ícone Instagram */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span>
                  <span className="block text-sm text-deep/70">Instagram</span>
                  <span className="font-semibold">@{consultant.instagram}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={consultant.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-deep/40 text-deep transition-colors group-hover:bg-deep group-hover:text-champagne">
                  {/* Ícone de localização */}
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
                  </svg>
                </span>
                <span>
                  <span className="block text-sm text-deep/70">Onde me encontrar</span>
                  <span className="font-semibold">{consultant.address}</span>
                  <span className="block text-xs text-deep/70 underline underline-offset-2">
                    Ver no Google Maps
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <form
            onSubmit={handleSubmit}
            className="space-y-5 bg-deep p-6 text-ivory shadow-2xl shadow-deep/40 sm:p-8"
          >
            <label className="block">
              <span className="text-sm font-medium text-sage">Seu nome</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Como podemos te chamar?"
                autoComplete="name"
                className={`mt-2 ${inputClass}`}
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-sage">Mensagem</span>
              <textarea
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Conte um pouco do que você procura…"
                className={`mt-2 resize-none ${inputClass}`}
              />
            </label>

            <button
              type="submit"
              className="w-full bg-champagne px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-deep transition-colors hover:bg-mist"
            >
              Enviar pelo WhatsApp
            </button>

            <p className="text-center text-xs text-sage/70">
              Ao enviar, o WhatsApp abre com a sua mensagem pronta — é só
              confirmar.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
