export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  includes: string;
  duration: string;
  priceFrom: number;
}

export interface WeeklyScheduleItem {
  /** 0 = Domingo, 1 = Segunda, ..., 6 = Sábado */
  dayIndex: number;
  label: string;
  shortLabel: string;
  hours: string;
  schemaDay?: string;
  opens?: string;
  closes?: string;
  openMinutes?: number;
  closeMinutes?: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  vehicle?: string;
  date?: string;
  rating: number;
  comment: string;
}

export const SITE_CONFIG = {
  businessName: "Club do Carro Estética Automotiva",
  shortName: "Club do Carro",
  tagline: "Estética Automotiva",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://clubdocarroestetica.com.br",

  /**
   * Número do WhatsApp com DDI + DDD, somente dígitos (ex: "5516999999999").
   * Configure via variável de ambiente NEXT_PUBLIC_WHATSAPP_NUMBER ou preencha aqui.
   * Nenhum número falso é exibido no site.
   */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),

  instagramHandle: "@clubdocarroestetica",
  instagramUrl: "https://www.instagram.com/clubdocarroestetica/",

  address: {
    street: "Av. Independência, 2918",
    neighborhood: "Alto da Boa Vista",
    city: "Ribeirão Preto",
    state: "SP",
    zipCode: "14025-230",
    country: "BR",
    short: "Av. Independência, 2918 · Alto da Boa Vista",
    full: "Av. Independência, 2918 - Alto da Boa Vista, Ribeirão Preto - SP, 14025-230",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Av.+Independ%C3%AAncia,+2918+-+Alto+da+Boa+Vista,+Ribeir%C3%A3o+Preto+-+SP,+14025-230",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Av.%20Independ%C3%AAncia,%202918%20-%20Alto%20da%20Boa%20Vista,%20Ribeir%C3%A3o%20Preto%20-%20SP,%2014025-230&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },

  googleRating: {
    score: 5.0,
    count: 39,
    reviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=Club+do+Carro+Est%C3%A9tica+Automotiva+Av.+Independ%C3%AAncia+2918+Ribeir%C3%A3o+Preto",
  },

  hoursSummary: "Seg–Sex 08h–18h · Sáb 08h–13h",

  weeklySchedule: [
    {
      dayIndex: 1,
      label: "Segunda-feira",
      shortLabel: "Seg",
      hours: "08:00 – 18:00",
      schemaDay: "Monday",
      opens: "08:00",
      closes: "18:00",
      openMinutes: 8 * 60,
      closeMinutes: 18 * 60,
    },
    {
      dayIndex: 2,
      label: "Terça-feira",
      shortLabel: "Ter",
      hours: "08:00 – 18:00",
      schemaDay: "Tuesday",
      opens: "08:00",
      closes: "18:00",
      openMinutes: 8 * 60,
      closeMinutes: 18 * 60,
    },
    {
      dayIndex: 3,
      label: "Quarta-feira",
      shortLabel: "Qua",
      hours: "08:00 – 18:00",
      schemaDay: "Wednesday",
      opens: "08:00",
      closes: "18:00",
      openMinutes: 8 * 60,
      closeMinutes: 18 * 60,
    },
    {
      dayIndex: 4,
      label: "Quinta-feira",
      shortLabel: "Qui",
      hours: "08:00 – 18:00",
      schemaDay: "Thursday",
      opens: "08:00",
      closes: "18:00",
      openMinutes: 8 * 60,
      closeMinutes: 18 * 60,
    },
    {
      dayIndex: 5,
      label: "Sexta-feira",
      shortLabel: "Sex",
      hours: "08:00 – 18:00",
      schemaDay: "Friday",
      opens: "08:00",
      closes: "18:00",
      openMinutes: 8 * 60,
      closeMinutes: 18 * 60,
    },
    {
      dayIndex: 6,
      label: "Sábado",
      shortLabel: "Sáb",
      hours: "08:00 – 13:00",
      schemaDay: "Saturday",
      opens: "08:00",
      closes: "13:00",
      openMinutes: 8 * 60,
      closeMinutes: 13 * 60,
    },
    {
      dayIndex: 0,
      label: "Domingo",
      shortLabel: "Dom",
      hours: "Fechado",
    },
  ] satisfies WeeklyScheduleItem[],

  services: [
    {
      id: "lavagem-express",
      number: "01",
      name: "Lavagem Express",
      includes:
        "Pré-lavagem com espuma ativa, lavagem externa com shampoo neutro, caixas de roda, condicionador fosco nos pneus, aspiração interna e limpeza de vidros.",
      duration: "45 min",
      priceFrom: 65,
    },
    {
      id: "lavagem-detalhada",
      number: "02",
      name: "Lavagem Detalhada",
      includes:
        "Lavagem técnica com pincelamento de emblemas, grades e cantos de porta, descontaminação leve, limpeza de painel e console, hidratação de plásticos e selante líquido.",
      duration: "2h",
      priceFrom: 140,
    },
    {
      id: "higienizacao-interna",
      number: "03",
      name: "Higienização Interna Completa",
      includes:
        "Extração profunda de bancos em tecido ou limpeza e hidratação de couro, teto, carpetes, cintos, forros de porta, porta-malas e sanitização dos dutos de ar.",
      duration: "4–5h",
      priceFrom: 290,
    },
    {
      id: "polimento-tecnico",
      number: "04",
      name: "Polimento Técnico",
      includes:
        "Lavagem técnica, descontaminação da pintura com clay bar, correção em etapas de riscos superficiais e marcas de lavagem, finalizado com proteção sintética.",
      duration: "6h",
      priceFrom: 480,
    },
    {
      id: "vitrificacao-pintura",
      number: "05",
      name: "Vitrificação de Pintura",
      includes:
        "Preparação completa, polimento técnico de nivelamento e aplicação de revestimento cerâmico com proteção UV, alta hidrorepelência e brilho duradouro.",
      duration: "1–2 dias",
      priceFrom: 1200,
    },
    {
      id: "lavagem-motor",
      number: "06",
      name: "Limpeza Técnica de Motor",
      includes:
        "Isolamento de módulos e conectores, remoção segura de graxa e poeira com produtos biodegradáveis e condicionamento seco de plásticos e mangueiras.",
      duration: "1h",
      priceFrom: 110,
    },
  ] satisfies ServiceItem[],

  /**
   * Depoimentos reais de clientes (copiados do Google).
   * Deixe vazio ([]) enquanto não inserir avaliações reais — a grade só renderiza quando houver itens.
   */
  reviews: [] as ReviewItem[],
} as const;

export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
