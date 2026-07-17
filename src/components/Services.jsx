import Reveal from './Reveal'
import { services } from '../data/site'

export default function Services() {
  return (
    <section id="servicos" className="bg-moss/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-champagne">
            Serviços
          </p>
          <h2 className="mt-5 font-display text-3xl leading-snug sm:text-4xl">
            Um consultor para cada etapa da jornada
          </h2>
          <span aria-hidden className="mx-auto mt-6 block h-px w-16 bg-bronze" />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 120}>
              <article className="group h-full border border-bronze/30 bg-deep px-8 pb-9 pt-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-champagne/70">
                <span className="font-display text-sm tracking-[0.2em] text-bronze">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-display text-2xl text-ivory">
                  {service.title}
                </h3>
                <span
                  aria-hidden
                  className="mt-4 block h-px w-10 bg-bronze/50 transition-all duration-300 group-hover:w-16 group-hover:bg-champagne"
                />
                <p className="mt-4 leading-relaxed text-sage">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
