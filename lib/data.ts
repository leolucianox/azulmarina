/* ----------------------------------------------------------------------------
   AZUL MARINA — empreendimento residencial de alto padrão (conteúdo fictício).
   Demonstração de portfólio. Imagens servidas pela CDN da Unsplash.
---------------------------------------------------------------------------- */

/** Monta uma URL de foto da Unsplash a partir do id. */
const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const BRAND = "AZUL MARINA";

export const HERO = {
  firstName: "AZUL",
  lastName: "MARINA",
  blurb:
    "Residências à beira-mar onde o horizonte faz parte da planta. Um endereço para poucos, em Jurerê Internacional.",
  location: "Jurerê Internacional · Florianópolis",
  status: "Lançamento 2026",
  units: "Apenas 24 unidades",
  image: img("1613490493576-7fde63acd811", 1800),
  imageAlt: "Residência contemporânea com piscina e vista para o mar ao entardecer",
};

export const CONCEPT = {
  // Renderizado com um link inline sobre `linkWord`.
  intro:
    "AZUL MARINA nasce do encontro entre arquitetura contemporânea e a serenidade do mar de Jurerê Internacional. São 24 residências assinadas, com pé-direito generoso, vidro do piso ao teto e varandas que dissolvem o limite entre o interior e o oceano. Cada detalhe foi pensado para emoldurar a luz, o vento e o azul.",
  linkWord: "Jurerê Internacional",
  linkHref: "https://maps.google.com/?q=Jurerê+Internacional+Florianópolis",
  ctaPrimary: { label: "Agendar visita", href: "#contato" },
  ctaSub: { label: "Baixar memorial", href: "#contato" },
};

export type Feature = {
  title: string;
  detail: string;
  /** rótulo curto (canto inferior do card) */
  tag: string;
  /** chave do ícone — resolvida em feature-card.tsx */
  icon: "waves" | "ruler" | "palm" | "shield" | "dumbbell" | "sparkles";
};

export const FEATURES: Feature[] = [
  {
    title: "Vista mar permanente",
    detail: "Todas as unidades de frente para o oceano, com varanda gourmet integrada.",
    tag: "Orientação solar leste",
    icon: "waves",
  },
  {
    title: "Assinatura arquitetônica",
    detail: "Projeto autoral com pé-direito de 3,1 m e esquadrias do piso ao teto.",
    tag: "Concreto · vidro · madeira",
    icon: "ruler",
  },
  {
    title: "Beira-mar de Jurerê",
    detail: "A 120 m da areia, no trecho mais valorizado da orla internacional.",
    tag: "Endereço premium",
    icon: "palm",
  },
  {
    title: "Segurança e privacidade",
    detail: "Portaria blindada 24h, controle biométrico e apenas 2 unidades por andar.",
    tag: "Acesso restrito",
    icon: "shield",
  },
  {
    title: "Wellness completo",
    detail: "Academia equipada, spa, sauna e piscina aquecida com borda infinita.",
    tag: "1.200 m² de lazer",
    icon: "dumbbell",
  },
  {
    title: "Acabamento premium",
    detail: "Entrega com porcelanato grande formato, automação e clima integrado.",
    tag: "Pronto para morar",
    icon: "sparkles",
  },
];

export type GalleryItem = {
  title: string;
  category: string;
  image: string;
  alt: string;
};

export const GALLERY: GalleryItem[] = [
  {
    title: "Living integrado",
    category: "Área íntima",
    image: img("1600210492486-724fe5c67fb0"),
    alt: "Sala de estar ampla e iluminada com vista para fora",
  },
  {
    title: "Suíte master",
    category: "Dormitórios",
    image: img("1505693416388-ac5ce068fe85"),
    alt: "Suíte master com cama king e luz natural",
  },
  {
    title: "Cozinha gourmet",
    category: "Gastronomia",
    image: img("1600489000022-c2086d79f9d4"),
    alt: "Cozinha gourmet em ilha com acabamento sofisticado",
  },
  {
    title: "Piscina com borda infinita",
    category: "Lazer",
    image: img("1582268611958-ebfd161ef9cf"),
    alt: "Piscina de borda infinita voltada para o mar",
  },
  {
    title: "Spa & wellness",
    category: "Bem-estar",
    image: img("1540555700478-4be289fbecef"),
    alt: "Ambiente de spa com água e iluminação suave",
  },
  {
    title: "Rooftop lounge",
    category: "Convívio",
    image: img("1600607687939-ce8a6c25118c"),
    alt: "Lounge no rooftop com estar contemporâneo",
  },
  {
    title: "Praia de Jurerê",
    category: "Entorno",
    image: img("1507525428034-b723cf961d3e"),
    alt: "Praia de areia clara e mar azul ao amanhecer",
  },
];

export type Typology = {
  name: string;
  area: string;
  detail: string;
  image: string;
  alt: string;
  /** destaque ocupa o card grande no início da grade */
  featured?: boolean;
};

export const TYPOLOGIES: Typology[] = [
  {
    name: "Cobertura Duplex",
    area: "210 m² + 90 m² de terraço",
    detail: "4 suítes · piscina privativa · home theater",
    image: img("1502672260266-1c1ef2d93688"),
    alt: "Cobertura duplex de luxo com grandes janelas e vista",
    featured: true,
  },
  {
    name: "Garden",
    area: "142 m² + jardim",
    detail: "3 suítes · jardim privativo · 3 vagas",
    image: img("1600585154340-be6161a56a0c"),
    alt: "Residência garden com fachada contemporânea",
  },
  {
    name: "Tipo Premium",
    area: "98 m²",
    detail: "2 suítes · varanda gourmet · 2 vagas",
    image: img("1600121848594-d8644e57abab"),
    alt: "Apartamento de dois dormitórios com decoração premium",
  },
  {
    name: "Studio Mar",
    area: "64 m²",
    detail: "1 suíte · living ampliado · 1 vaga",
    image: img("1600566753086-00f18fb6b3ea"),
    alt: "Studio compacto e sofisticado com acabamento claro",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ: FaqItem[] = [
  {
    question: "Qual a previsão de entrega do AZUL MARINA?",
    answer:
      "As obras iniciam no segundo semestre de 2026, com entrega prevista para dezembro de 2028. O cronograma é acompanhado mensalmente e compartilhado com cada cliente pelo portal exclusivo do empreendimento.",
  },
  {
    question: "Quais as condições e formas de pagamento?",
    answer:
      "Trabalhamos com entrada facilitada, parcelamento direto com a construtora durante a obra e saldo na entrega das chaves, com possibilidade de financiamento bancário. Cada plano é montado de forma personalizada conforme o perfil do investidor.",
  },
  {
    question: "É possível personalizar a planta da unidade?",
    answer:
      "Sim. Até determinada fase da obra, oferecemos opções de plantas flexíveis e um programa de personalização de acabamentos com nosso escritório de arquitetura parceiro, sem custo de consultoria.",
  },
  {
    question: "Como funciona a visita ao decorado e ao terreno?",
    answer:
      "As visitas são agendadas e acompanhadas por um consultor especializado. Você conhece o apartamento decorado, o terreno na orla de Jurerê e recebe o memorial descritivo completo. Agende pelo formulário ou pelo WhatsApp.",
  },
  {
    question: "O empreendimento é um bom investimento?",
    answer:
      "Jurerê Internacional é um dos endereços de maior valorização e liquidez do litoral brasileiro. Com apenas 24 unidades e alta demanda por locação de temporada, o AZUL MARINA combina uso pessoal e potencial de renda.",
  },
  {
    question: "Há taxa de condomínio estimada?",
    answer:
      "Sim, fornecemos uma estimativa detalhada de condomínio considerando a estrutura de lazer e serviços. Por se tratar de um edifício boutique, o rateio é distribuído entre poucas unidades de alto padrão.",
  },
];

export const CONTACT = {
  headline: "Reserve sua visita",
  subline:
    "Deixe seus dados e um de nossos consultores entrará em contato para apresentar o AZUL MARINA e agendar sua visita ao decorado.",
  phone: "+55 (48) 3000-2026",
  whatsapp: "https://wa.me/5548300020260",
  email: "contato@azulmarina.com.br",
  address: "Av. dos Búzios, 2026 · Jurerê Internacional · Florianópolis/SC",
};

export const SOCIALS = {
  instagram: "https://www.instagram.com/",
  whatsapp: CONTACT.whatsapp,
  email: `mailto:${CONTACT.email}`,
};

export const COPYRIGHT = "© 2026 AZUL MARINA Incorporações. Imagens meramente ilustrativas.";
