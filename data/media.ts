/**
 * Catálogo central de mídias do site.
 * Troque caminhos em /public/media aqui em um único lugar.
 */

export interface ServiceMediaAsset {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export interface VideoMediaItem {
  id: string;
  title: string;
  service: string;
  caption: string;
  src: string;
  /** Opcional: se omitido, exibe o frame inicial real do próprio vídeo */
  poster?: string;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  service: string;
  vehicle: string;
  notes?: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
}

/**
 * Placeholder escuro neutro (16x10 SVG em base64) para next/image placeholder="blur"
 * evitando flash claro durante o carregamento.
 */
export const DARK_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjMTExMzE1Ii8+PC9zdmc+";

export const MEDIA = {
  logo: {
    src: "/media/logo.png",
    alt: "Club do Carro Estética Automotiva",
  },

  hero: {
    /** Vídeo curto em loop no fundo do hero (deixe vazio para usar apenas a foto) */
    videoSrc: "/media/video-destaque-1.mp4",
    posterSrc: "/media/ram-secagem-tecnica.jpg",
    fallbackImageSrc: "/media/ram-secagem-tecnica.jpg",
    alt: "Secagem técnica com soprador no estúdio Club do Carro Estética Automotiva",
  },

  /**
   * Foto de prévia de cada serviço (painel sticky no desktop e acordeão no mobile).
   * Substitua por fotos dedicadas de cada procedimento em /public/media quando desejar.
   */
  services: {
    "lavagem-express": {
      src: "/media/stepway-finalizado.jpg",
      alt: "Veículo branco finalizado após lavagem express com acabamento fosco nos pneus",
      caption: "Acabamento limpo para a rotina, sem agressão ao verniz.",
      objectPosition: "center 58%",
    },
    "lavagem-detalhada": {
      src: "/media/ram-secagem-tecnica.jpg",
      alt: "Secagem técnica com soprador em picape RAM no box do Club do Carro",
      caption: "Pincelamento técnico e secagem sem toque em cantos e emblemas.",
      objectPosition: "center 35%",
    },
    "higienizacao-interna": {
      src: "/media/audi-q3-box.jpg",
      alt: "Audi Q3 branco finalizado no box interno do estúdio",
      caption: "Cabine renovada, limpa e livre de odores artificiais.",
      objectPosition: "center center",
    },
    "polimento-tecnico": {
      src: "/media/audi-q3-box.jpg",
      alt: "Reflexo de pintura branca sob iluminação técnica no box",
      caption: "Nivelamento de verniz e recuperação de profundidade de brilho.",
      objectPosition: "45% center",
    },
    "vitrificacao-pintura": {
      src: "/media/ram-secagem-tecnica.jpg",
      alt: "Pintura grafite com brilho espelhado após preparação técnica",
      caption: "Proteção cerâmica de longa duração e hidrorepelência.",
      objectPosition: "center 45%",
    },
    "lavagem-motor": {
      src: "/media/stepway-finalizado.jpg",
      alt: "Acabamento técnico com proteção de plásticos e componentes",
      caption: "Limpeza segura com isolamento elétrico e condicionamento seco.",
      objectPosition: "center 65%",
    },
  } satisfies Record<string, ServiceMediaAsset>,

  /**
   * Vídeos verticais reais gravados no estúdio.
   * Sem `poster`, o card exibe automaticamente o frame real do próprio vídeo.
   * Deixe vazio ([]) se não quiser exibir a seção de vídeos.
   */
  videos: [
    {
      id: "vid-1",
      title: "Bastidores no box",
      service: "Lavagem Detalhada",
      caption: "Pincelamento de detalhes, espuma ativa e secagem técnica.",
      src: "/media/video-destaque-1.mp4",
    },
    {
      id: "vid-2",
      title: "Brilho na entrega",
      service: "Estética Automotiva",
      caption: "Inspeção final sob luz natural antes da entrega ao cliente.",
      src: "/media/video-destaque-2.mp4",
    },
    {
      id: "vid-3",
      title: "Padrão express",
      service: "Lavagem Express",
      caption: "Processo seguro com shampoo neutro e acabamento fosco.",
      src: "/media/video-destaque-3.mp4",
    },
  ] satisfies VideoMediaItem[],

  /**
   * Pares reais de Antes e Depois.
   * Sem pares válidos (beforeImage + afterImage preenchidos), o comparador não renderiza.
   * Exemplo:
   * {
   *   id: "ba-1",
   *   title: "Correção de marcas de lavagem",
   *   service: "Polimento Técnico",
   *   vehicle: "Audi Q3",
   *   beforeImage: "/media/antes-1.jpg",
   *   afterImage: "/media/depois-1.jpg",
   * }
   */
  beforeAfter: [] as BeforeAfterPair[],
};
