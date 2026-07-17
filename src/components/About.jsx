import Reveal from './Reveal'
import { consultant } from '../data/site'

export default function About() {
  return (
    <section id="sobre" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-champagne">
            Sobre
          </p>
          <h2 className="mt-5 font-display text-3xl leading-snug sm:text-4xl">
            Consultoria com método, do início ao fim
          </h2>
          <span aria-hidden className="mt-6 block h-px w-16 bg-bronze" />
        </Reveal>

        <div className="space-y-6 text-lg leading-relaxed text-sage">
          <Reveal delay={100}>
            <p>
              Há 2 anos no mercado imobiliário, somo 30
              negociações concluídas em {consultant.region} — entre compras,
              vendas e financiamentos. Cada operação segue o mesmo padrão:
              análise criteriosa do imóvel, negociação transparente e
              acompanhamento integral até a assinatura.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <blockquote className="border-l-2 border-champagne pl-6 font-display text-xl italic text-ivory">
              “Cada cliente tem um objetivo diferente. Meu trabalho é traçar o
              caminho mais seguro e eficiente até ele.”
            </blockquote>
          </Reveal>

          <Reveal delay={300}>
            <p>
              O processo começa por entender o objetivo e o orçamento de quem
              contrata. A partir daí, são apresentadas opções compatíveis, com
              dados de mercado e projeções de custo — e a decisão fica sempre
              com o cliente. Comunicação objetiva e resposta rápida no
              WhatsApp em todas as etapas.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
