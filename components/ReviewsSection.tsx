import { ArrowUpRight, Star } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { Reveal } from "@/components/Reveal";

export function ReviewsSection() {
  const realReviews = SITE_CONFIG.reviews;

  return (
    <section
      id="avaliacoes"
      aria-labelledby="avaliacoes-heading"
      className="surface-light bg-light text-on-light py-14 md:py-20 border-b border-border-light"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal>
          {/* Faixa compacta sempre baseada na nota real do Google */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-4xl sm:text-5xl font-semibold tabular-nums tracking-[-0.04em] text-on-light">
                  {SITE_CONFIG.googleRating.score.toFixed(1).replace(".", ",")}
                </span>
                <span className="font-mono text-xs text-on-light-muted">/ 5,0</span>
              </div>

              <div className="border-l border-border-light pl-5">
                <div
                  className="flex items-center gap-1"
                  aria-label="Avaliação 5 de 5 estrelas no Google"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-accent-ink text-accent-ink"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <h2
                  id="avaliacoes-heading"
                  className="mt-1 font-display font-semibold text-base sm:text-lg text-on-light"
                >
                  {SITE_CONFIG.googleRating.count} avaliações no Google
                </h2>
              </div>
            </div>

            <a
              href={SITE_CONFIG.googleRating.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-light self-start md:self-auto"
            >
              <span>Ver perfil no Google</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Depoimentos só renderizam se existirem dados reais em data/config.ts */}
          {realReviews.length > 0 && (
            <div className="mt-10 pt-10 border-t border-border-light grid grid-cols-1 md:grid-cols-3 gap-8">
              {realReviews.map((review) => (
                <figure key={review.id} className="flex flex-col justify-between">
                  <blockquote className="text-sm text-on-light leading-relaxed">
                    “{review.comment}”
                  </blockquote>
                  <figcaption className="mt-4 pt-3 border-t border-border-light flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-semibold text-on-light">{review.author}</span>
                    <span className="font-mono text-on-light-muted">
                      {[review.vehicle, review.date].filter(Boolean).join(" · ")}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
