"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, MapPin, Sparkles, Star } from "lucide-react";
import { SITE_CONFIG, formatCurrencyBRL } from "@/data/config";
import { DARK_BLUR_DATA_URL, MEDIA } from "@/data/media";
import { getFirstAvailableIsoDate } from "@/lib/schedule";
import { useScheduleDays } from "@/lib/useScheduleDays";
import { STUDIO_EASE } from "@/components/Reveal";

interface HeroProps {
  onQuickBook: (serviceId: string, isoDate: string) => void;
}

export function Hero({ onQuickBook }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const allDays = useScheduleDays();
  const availableDays = useMemo(
    () => allDays.filter((d) => !d.disabled),
    [allDays]
  );

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SITE_CONFIG.services[1]?.id ?? SITE_CONFIG.services[0].id
  );
  const [selectedDateOverride, setSelectedDateOverride] = useState<string>("");
  const selectedDate = selectedDateOverride || getFirstAvailableIsoDate(availableDays);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickBook(selectedServiceId, selectedDate);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.52, ease: STUDIO_EASE },
    },
  };

  return (
    <section
      id="hero"
      aria-label="Apresentação"
      className="relative min-h-[640px] h-[92svh] max-h-[960px] w-full bg-dark overflow-hidden flex flex-col justify-end"
    >
      {/* Mídia full-bleed (vídeo curto em loop ou foto estática se reduced-motion) */}
      <div className="absolute inset-0 z-0">
        {MEDIA.hero.videoSrc && !prefersReducedMotion ? (
          <video
            src={MEDIA.hero.videoSrc}
            poster={MEDIA.hero.posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={MEDIA.hero.alt}
            className="w-full h-full object-cover object-center studio-photo scale-[1.01]"
          />
        ) : (
          <Image
            src={MEDIA.hero.fallbackImageSrc}
            alt={MEDIA.hero.alt}
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL={DARK_BLUR_DATA_URL}
            className="object-cover object-center studio-photo"
          />
        )}

        {/* Máscara funcional de legibilidade apenas na base e à esquerda */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(14,15,16,0.86) 0%, rgba(14,15,16,0.52) 48%, rgba(14,15,16,0.18) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(14,15,16,0.96) 0%, rgba(14,15,16,0.68) 32%, rgba(14,15,16,0.12) 66%, rgba(14,15,16,0.42) 100%)",
          }}
        />
      </div>

      {/* Conteúdo ancorado na base */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 pt-24 pb-8 md:pb-12">
        <motion.div
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          className="max-w-3xl"
        >
          {/* Linha discreta de credenciais reais */}
          <motion.div
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-[13px] text-on-dark-muted mb-5"
          >
            <a
              href={SITE_CONFIG.googleRating.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-on-dark hover:text-accent transition-colors"
            >
              <Star className="w-3.5 h-3.5 fill-accent text-accent" aria-hidden="true" />
              <span className="font-mono tabular-nums font-medium">
                {SITE_CONFIG.googleRating.score.toFixed(1).replace(".", ",")}
              </span>
              <span className="text-on-dark-muted">
                ({SITE_CONFIG.googleRating.count} avaliações no Google)
              </span>
            </a>
            <span className="text-white/20 hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-on-dark-muted" aria-hidden="true" />
              <span>{SITE_CONFIG.address.street} · Ribeirão Preto</span>
            </span>
            <span className="text-white/20 hidden md:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden md:inline font-mono tabular-nums text-[12px]">
              {SITE_CONFIG.hoursSummary}
            </span>
          </motion.div>

          {/* Título em no máximo 2 linhas */}
          <motion.h1
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="heading-hero text-on-dark max-w-[18ch]"
          >
            Acabamento técnico.
            <br />
            Brilho sem atalhos.
          </motion.h1>

          {/* Subtítulo em 1 frase */}
          <motion.p
            variants={prefersReducedMotion ? undefined : itemVariants}
            className="mt-4 text-base sm:text-lg text-on-dark-muted max-w-xl leading-relaxed"
          >
            Lavagem detalhada, higienização interna, polimento e vitrificação no Alto da Boa Vista
            com processo controlado em cada etapa.
          </motion.p>
        </motion.div>

        {/* Barra de agendamento rápido integrada na base do hero */}
        <motion.form
          onSubmit={handleSubmit}
          aria-label="Agendamento rápido"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: STUDIO_EASE }}
          className="mt-8 md:mt-10 bg-dark-elevated border border-border-dark-strong rounded-[8px] p-2 sm:p-2.5 grid grid-cols-1 md:grid-cols-[1.35fr_1fr_auto] gap-2"
        >
          <div className="flex flex-col justify-center px-3 py-1.5 rounded-[6px] bg-dark border border-border-dark focus-within:border-accent transition-colors">
            <label
              htmlFor="hero-service"
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] text-on-dark-muted"
            >
              <Sparkles className="w-3 h-3 text-accent" aria-hidden="true" />
              <span>Serviço</span>
            </label>
            <select
              id="hero-service"
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              className="mt-0.5 bg-transparent text-sm font-medium text-on-dark focus:outline-none cursor-pointer pr-2"
            >
              {SITE_CONFIG.services.map((service) => (
                <option
                  key={service.id}
                  value={service.id}
                  className="bg-dark text-on-dark"
                >
                  {service.name} — {formatCurrencyBRL(service.priceFrom)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col justify-center px-3 py-1.5 rounded-[6px] bg-dark border border-border-dark focus-within:border-accent transition-colors">
            <label
              htmlFor="hero-date"
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] text-on-dark-muted"
            >
              <Calendar className="w-3 h-3 text-accent" aria-hidden="true" />
              <span>Data preferida</span>
            </label>
            <select
              id="hero-date"
              value={selectedDate}
              onChange={(e) => setSelectedDateOverride(e.target.value)}
              className="mt-0.5 bg-transparent text-sm font-medium text-on-dark focus:outline-none cursor-pointer pr-2"
            >
              {availableDays.map((day) => (
                <option key={day.iso} value={day.iso} className="bg-dark text-on-dark">
                  {day.isToday ? "Hoje" : day.weekdayShort}, {day.dayNumber} {day.monthShort}
                  {day.isSaturday ? " (08h–13h)" : ""}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="btn-primary group md:px-6 md:min-w-[164px] whitespace-nowrap"
          >
            <span>Agendar</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
