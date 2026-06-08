# AZUL MARINA

Landing page de um empreendimento residencial de alto padrão (fictício) à
beira-mar em Jurerê Internacional, Florianópolis. Peça de portfólio: uma página
editorial de narrativa única, com tipografia display dominante, paleta azul
premium com acento dourado, rolagem suave e animações de entrada.

> Conteúdo e imagens meramente ilustrativos. Fotos servidas pela CDN da Unsplash.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Framer Motion · Lenis · lucide-react

## Como rodar

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de produção:

```bash
npm run build
npm start
```

## Estrutura

- `app/` — layout, página única e tokens de design (`globals.css`)
- `components/sections/` — uma seção por arquivo (Hero, Conceito, Diferenciais,
  Galeria, Tipologias, FAQ, Contato)
- `components/ui/` — cards e elementos reutilizáveis
- `components/layout/` — logo fixo, botão de WhatsApp, smooth-scroll
- `lib/data.ts` — todo o conteúdo do site (textos, fotos, tipos)

Veja [`CLAUDE.md`](./CLAUDE.md) para detalhes de arquitetura e convenções.

## Deploy

Pronto para a [Vercel](https://vercel.com) sem configuração: o framework é
detectado automaticamente, não há variáveis de ambiente e a saída é estática.
