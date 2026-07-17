import nicollasPhoto from '../assets/nicollas.jpg'
import {
  consultant,
  stats,
  highlights,
  whatsappLink,
  defaultWhatsappMessage,
} from '../data/site'

const ICONS = {
  key: (
    <path d="M14.5 4a5.5 5.5 0 1 0 1.7 10.73L18 16.5V19h2.5v2.5H23V19l-4.77-4.77A5.5 5.5 0 0 0 14.5 4Zm-1.8 4.7a1.6 1.6 0 1 1-2.26 2.26 1.6 1.6 0 0 1 2.26-2.26Z" />
  ),
  chat: (
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.5-1.2A9 9 0 1 0 12 3Zm-4 8h8v1.8H8V11Zm0-3.4h8v1.8H8V7.6Zm0 6.8h5.4v1.8H8v-1.8Z" />
  ),
  document: (
    <path d="M6 2h9l4 4v16H6V2Zm8 1.5V7h3.5L14 3.5ZM8.5 11h7v1.8h-7V11Zm0 3.5h7v1.8h-7v-1.8Zm0 3.5h4.5v1.8H8.5V18Z" />
  ),
  map: (
    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
  ),
}

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-36 sm:pt-40">
      {/* Vinheta suave ao fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(46,64,54,0.9),transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* Texto */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p
            className="hero-rise text-xs font-semibold uppercase tracking-[0.3em] text-champagne"
            style={{ animationDelay: '0.1s' }}
          >
            {consultant.role} · {consultant.region}
          </p>

          <h1
            className="hero-rise mt-6 font-display text-4xl leading-[1.15] sm:text-5xl lg:text-[3.4rem]"
            style={{ animationDelay: '0.25s' }}
          >
            Sua próxima conquista{' '}
            <em className="text-champagne">começa aqui</em>
          </h1>

          <p
            className="hero-rise mx-auto mt-6 max-w-md text-lg leading-relaxed text-sage lg:mx-0"
            style={{ animationDelay: '0.4s' }}
          >
            Do primeiro contato às chaves na mão: consultoria imobiliária
            próxima, transparente e focada em realizar o seu sonho.
          </p>

          <div
            className="hero-rise mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            style={{ animationDelay: '0.55s' }}
          >
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-champagne px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.14em] text-deep transition-colors hover:bg-bronze hover:text-ivory sm:w-auto"
            >
              Tenho interesse em conversar
            </a>
            <a
              href="#servicos"
              className="w-full border border-sage/40 px-8 py-4 text-center text-sm font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-champagne hover:text-champagne sm:w-auto"
            >
              Conhecer os serviços
            </a>
          </div>

          <dl
            className="hero-rise mt-14 grid grid-cols-3 gap-4 border-t border-moss pt-8 text-left"
            style={{ animationDelay: '0.7s' }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl text-champagne sm:text-3xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-xs leading-snug text-sage sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Retrato com moldura clássica */}
        <div className="order-1 flex justify-center lg:order-2">
          <figure className="hero-rise relative w-64 sm:w-80 lg:w-[22rem]" style={{ animationDelay: '0.15s' }}>
            {/* Moldura fina deslocada, como no modelo de referência */}
            <div
              aria-hidden
              className="absolute inset-0 translate-x-4 translate-y-4 border border-champagne/60"
            />
            <img
              src={nicollasPhoto}
              alt={`Retrato de ${consultant.fullName}, ${consultant.role}`}
              className="relative block w-full border-2 border-champagne object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className="absolute -bottom-6 left-1/2 w-max -translate-x-1/2 bg-moss px-7 py-2.5 text-center shadow-xl shadow-deep/60">
              <span className="block font-display text-base text-ivory">
                {consultant.name}
              </span>
              <span className="block text-[0.6rem] uppercase tracking-[0.24em] text-champagne">
                de Los Santos Pereira
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Destaques, como a faixa de diferenciais do modelo */}
      <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <ul className="grid grid-cols-1 divide-y divide-moss border border-moss bg-deep/80 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {highlights.map((item) => (
            <li key={item.label} className="flex items-center gap-4 px-6 py-5">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6 shrink-0 text-champagne"
                aria-hidden
              >
                {ICONS[item.icon]}
              </svg>
              <span className="text-sm leading-snug text-sage">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
