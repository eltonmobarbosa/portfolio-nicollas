# Portfólio — Nicollas Andrius · Consultor Imobiliário

Site one-page em **React + Vite + Tailwind CSS v4**, pronto para deploy na Vercel.

## Rodando localmente

```bash
npm install
npm run dev      # ambiente de desenvolvimento (http://localhost:5173)
npm run build    # build de produção (gera a pasta dist/)
npm run preview  # serve o build localmente
```

## Como editar o conteúdo

Todo o texto editável fica em **`src/data/site.js`**: nome, telefone/WhatsApp,
Instagram, estatísticas, serviços e links do menu. Para mudar textos maiores
(história, títulos de seção), edite o componente da seção correspondente.

| Seção          | Arquivo                          |
| -------------- | -------------------------------- |
| Menu           | `src/components/Navbar.jsx`      |
| Hero (porta)   | `src/components/Hero.jsx`        |
| Sobre          | `src/components/About.jsx`       |
| Serviços       | `src/components/Services.jsx`    |
| Contato        | `src/components/Contact.jsx`     |
| Rodapé         | `src/components/Footer.jsx`      |

- **Foto:** substitua `src/assets/nicollas.jpg`.
- **Cores:** a paleta oficial (arquivo "paleta de cores nova") está declarada
  no bloco `@theme` de `src/index.css` (`mist`, `deep`, `moss`, `bronze`,
  `champagne` + neutros `ivory`/`sage`).

## Contato sem backend

O formulário não usa servidor: ele monta uma mensagem e abre
o WhatsApp do Nicollas com o texto pronto (`wa.me`). Não há dados sensíveis nem
API keys no projeto.

## Deploy na Vercel

1. Suba o projeto para um repositório (GitHub, GitLab…).
2. Na Vercel, **Add New Project** → importe o repositório.
3. A Vercel detecta Vite automaticamente (build `npm run build`, output `dist`).
4. Deploy — nada mais a configurar.
