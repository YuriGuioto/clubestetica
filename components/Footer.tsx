import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { DARK_BLUR_DATA_URL, MEDIA } from "@/data/media";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-dark text-on-dark pb-20 md:pb-12 pt-14">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-border-dark">
          {/* Coluna 1: Marca e contato */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src={MEDIA.logo.src}
                alt={MEDIA.logo.alt}
                width={36}
                height={36}
                placeholder="blur"
                blurDataURL={DARK_BLUR_DATA_URL}
                className="w-9 h-9 rounded-full object-cover border border-border-dark"
              />
              <div>
                <p className="font-display font-semibold text-base text-on-dark leading-tight">
                  {SITE_CONFIG.shortName}
                </p>
                <p className="text-xs text-on-dark-muted">{SITE_CONFIG.tagline}</p>
              </div>
            </div>

            <address className="not-italic text-sm text-on-dark-muted leading-relaxed">
              {SITE_CONFIG.address.street}
              <br />
              {SITE_CONFIG.address.neighborhood}, {SITE_CONFIG.address.city} -{" "}
              {SITE_CONFIG.address.state}
              <br />
              CEP {SITE_CONFIG.address.zipCode}
            </address>

            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-hover transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Atendimento pelo WhatsApp</span>
            </a>
          </div>

          {/* Coluna 2: Horários */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-on-dark-muted mb-4">
              Horários
            </h3>
            <ul className="space-y-2 text-sm text-on-dark-muted">
              <li className="flex justify-between gap-4">
                <span>Segunda a Sexta</span>
                <span className="font-mono text-xs tabular-nums text-on-dark">
                  08:00 – 18:00
                </span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sábado</span>
                <span className="font-mono text-xs tabular-nums text-on-dark">
                  08:00 – 13:00
                </span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Domingo</span>
                <span className="font-mono text-xs text-white/35">Fechado</span>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Instagram e atalhos */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-on-dark-muted mb-4">
              Instagram
            </h3>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-on-dark hover:text-accent transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-accent"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>{SITE_CONFIG.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-on-dark-muted" aria-hidden="true" />
            </a>
            <p className="mt-2.5 text-xs text-on-dark-muted leading-relaxed max-w-xs">
              Acompanhe entregas, bastidores do box e resultados diários em Ribeirão Preto.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-on-dark-muted">
          <p>{SITE_CONFIG.businessName}</p>
          <p>
            Nota {SITE_CONFIG.googleRating.score.toFixed(1).replace(".", ",")} no Google (
            {SITE_CONFIG.googleRating.count} avaliações)
          </p>
        </div>
      </div>
    </footer>
  );
}
