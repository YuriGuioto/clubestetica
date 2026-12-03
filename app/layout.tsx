import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { SITE_CONFIG } from "@/data/config";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: `${SITE_CONFIG.businessName} | Ribeirão Preto - SP`,
  description:
    "Estética automotiva em Ribeirão Preto. Lavagem express e detalhada, higienização interna, polimento técnico e vitrificação na Av. Independência, 2918. Nota 5,0 no Google.",
  keywords: [
    "estética automotiva Ribeirão Preto",
    "lavagem detalhada Ribeirão Preto",
    "higienização interna carro Ribeirão Preto",
    "polimento técnico Ribeirão Preto",
    "vitrificação de pintura Ribeirão Preto",
    "Club do Carro Estética Automotiva",
    "Alto da Boa Vista Ribeirão Preto",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE_CONFIG.businessName,
    title: `${SITE_CONFIG.businessName} | Ribeirão Preto - SP`,
    description:
      "Cuidado técnico de pintura e interior na Av. Independência, 2918 - Alto da Boa Vista. Nota 5,0 no Google com 39 avaliações.",
    images: [
      {
        url: "/media/ram-secagem-tecnica.jpg",
        width: 1200,
        height: 630,
        alt: "Club do Carro Estética Automotiva em Ribeirão Preto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.businessName} | Ribeirão Preto`,
    description:
      "Lavagem detalhada, higienização interna, polimento técnico e vitrificação na Av. Independência, 2918.",
    images: ["/media/ram-secagem-tecnica.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

function buildLocalBusinessJsonLd() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    name: SITE_CONFIG.businessName,
    url: SITE_CONFIG.siteUrl,
    priceRange: "$$",
    sameAs: [SITE_CONFIG.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.zipCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    openingHoursSpecification: SITE_CONFIG.weeklySchedule
      .filter((item) => item.schemaDay && item.opens && item.closes)
      .map((item) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: item.schemaDay,
        opens: item.opens,
        closes: item.closes,
      })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE_CONFIG.googleRating.score.toFixed(1),
      reviewCount: SITE_CONFIG.googleRating.count,
      bestRating: "5",
      worstRating: "1",
    },
  };

  if (SITE_CONFIG.whatsappNumber) {
    schema.telephone = `+${SITE_CONFIG.whatsappNumber}`;
  }

  return schema;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${bricolageGrotesque.variable} ${instrumentSans.variable} ${jetBrainsMono.variable} antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-dark text-on-dark"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
