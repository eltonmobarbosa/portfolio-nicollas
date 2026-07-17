/**
 * Conteúdo editável do site.
 * Para atualizar textos, contatos ou serviços, altere apenas este arquivo.
 */

export const consultant = {
  name: 'Nicollas Andrius',
  fullName: 'Nicollas Andrius de Los Santos Pereira',
  role: 'Consultor Imobiliário',
  region: 'Porto Alegre e região',
  // Formato internacional, somente dígitos — usado nos links do WhatsApp.
  whatsapp: '5551997887935',
  phoneDisplay: '+55 51 99788-7935',
  instagram: 'emp_andrius',
  instagramUrl: 'https://instagram.com/emp_andrius',
  address: 'Av. Cavalhada, 3884 — Porto Alegre/RS',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Cavalhada,+3884,+Porto+Alegre,+RS',
}

export const announcement =
  'Você merece o melhor em cada aspecto da sua vida.'

export const stats = [
  { value: '2 anos', label: 'de dedicação ao mercado imobiliário' },
  { value: '30', label: 'sonhos realizados — e contando' },
  { value: '100%', label: 'de acompanhamento, da visita às chaves' },
]

export const highlights = [
  { icon: 'key', label: 'Acompanhamento completo, da visita às chaves' },
  { icon: 'chat', label: 'Resposta rápida direto no WhatsApp' },
  { icon: 'document', label: 'Financiamento e documentação assistidos' },
  { icon: 'map', label: 'Porto Alegre e região' },
]

export const services = [
  {
    title: 'Comprar com segurança',
    description:
      'Busca de imóveis alinhados ao seu perfil e orçamento, visitas acompanhadas e negociação transparente até a assinatura.',
  },
  {
    title: 'Auxílio em dúvidas e documentação',
    description:
      'Orientação sobre financiamento, documentação e burocracias do mercado imobiliário, para que você não perca tempo nem dinheiro.',
  },
  {
    title: 'Financiar sem dor de cabeça',
    description:
      'Simulação, organização de documentos e acompanhamento do crédito junto ao banco, do início à aprovação.',
  },
]

export const navLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#contato', label: 'Contato' },
]

/** Monta um link do WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${consultant.whatsapp}?text=${text}`
}

export const defaultWhatsappMessage =
  'Olá, Nicollas! Vi seu portfólio e quero conversar sobre imóveis.'
