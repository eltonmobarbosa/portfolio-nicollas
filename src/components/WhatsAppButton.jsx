import { whatsappLink, defaultWhatsappMessage } from '../data/site'

/** Botão flutuante de WhatsApp, visível em toda a página. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-champagne text-deep shadow-xl shadow-deep/50 transition-all hover:scale-110 hover:bg-bronze hover:text-ivory sm:bottom-8 sm:right-8"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.66 15L2 22l5.13-1.34A10 10 0 1 0 12 2Zm0 18.1a8.07 8.07 0 0 1-4.1-1.12l-.3-.18-3.04.8.81-2.97-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.44-6.07c-.24-.12-1.43-.7-1.66-.79-.22-.08-.38-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.53.06a6.6 6.6 0 0 1-3.3-2.88c-.25-.43.25-.4.71-1.32.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.85.83-.85 2.02 0 1.2.87 2.35 1 2.51.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
      </svg>
    </a>
  )
}
