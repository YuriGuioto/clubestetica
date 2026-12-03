"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Clock, Plus } from "lucide-react";
import { SITE_CONFIG, formatCurrencyBRL } from "@/data/config";
import { DARK_BLUR_DATA_URL, MEDIA } from "@/data/media";
import { Reveal, STUDIO_EASE } from "@/components/Reveal";

interface ServicesSectionProps {
  selectedIds: string[];
  onToggleService: (id: string) => void;
}

export function ServicesSection({ selectedIds, onToggleService }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [focusedId, setFocusedId] = useState<string>(SITE_CONFIG.services[0].id);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(
    SITE_CONFIG.services[0].id
  );

  const focusedService =
    SITE_CONFIG.services.find((s) => s.id === focusedId) ?? SITE_CONFIG.services[0];
  const focusedMedia =
    MEDIA.services[focusedService.id as keyof typeof MEDIA.services] ??
    MEDIA.services["lavagem-detalhada"];

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="surface-light bg-light text-on-light py-16 md:py-24 lg:py-32 border-b border-border-light"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 md:pb-14 border-b border-border-light">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-on-light-muted">
              Serviços e tabela inicial
            </p>
            <h2 id="servicos-heading" className="heading-section mt-2 text-on-light">
              Escolha o nível de cuidado
            </h2>
          </div>
          <p className="text-sm text-on-light-muted max-w-md">
            Selecione um ou mais procedimentos para montar o resumo e seguir direto para o
            agendamento no WhatsApp. Valores sujeitos ao porte e estado do veículo.
          </p>
        </Reveal>

        {/* Layout desktop: lista numerada à esquerda + painel sticky à direita */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 pt-4 items-start">
          <div className="lg:col-span-7 divide-y divide-border-light border-b border-border-light">
            {SITE_CONFIG.services.map((service) => {
              const isSelected = selectedIds.includes(service.id);
              const isFocused = focusedId === service.id;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setFocusedId(service.id)}
                  onFocus={() => setFocusedId(service.id)}
                  className={`group py-6 transition-colors duration-200 ${
                    isFocused ? "bg-light-elevated/60 -mx-4 px-4 rounded-[6px]" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums pt-1.5 transition-colors ${
                          isSelected || isFocused ? "text-accent-ink font-semibold" : "text-on-light-muted"
                        }`}
                      >
                        {service.number}
                      </span>

                      <div className="min-w-0">
                        <h3 className="font-display font-semibold text-xl tracking-[-0.02em] text-on-light">
                          {service.name}
                        </h3>
                        <p className="mt-1.5 text-sm text-on-light-muted leading-relaxed">
                          {service.includes}
                        </p>
                        <div className="mt-3 flex items-center gap-4 font-mono text-xs tabular-nums text-on-light-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            {service.duration}
                          </span>
                          <span className="text-border-light-strong" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-sm font-semibold text-accent-ink">
                            a partir de {formatCurrencyBRL(service.priceFrom)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setFocusedId(service.id);
                        onToggleService(service.id);
                      }}
                      aria-pressed={isSelected}
                      className={`shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 rounded-[6px] text-xs font-semibold border transition-colors duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-on-light text-accent border-on-light"
                          : "bg-transparent text-on-light border-border-light-strong hover:border-on-light hover:bg-on-light hover:text-white"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Selecionado</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Adicionar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Painel sticky com foto do serviço em foco */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 pt-2">
            <div className="rounded-[8px] overflow-hidden border border-border-light bg-dark">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-dark">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={focusedService.id}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.28, ease: STUDIO_EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={focusedMedia.src}
                      alt={focusedMedia.alt}
                      fill
                      sizes="(min-width: 1024px) 460px, 100vw"
                      placeholder="blur"
                      blurDataURL={DARK_BLUR_DATA_URL}
                      style={{ objectPosition: focusedMedia.objectPosition ?? "center" }}
                      className="object-cover studio-photo"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(0deg, rgba(14,15,16,0.82) 0%, rgba(14,15,16,0.1) 55%)",
                      }}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                      {focusedService.number} · {focusedService.duration}
                    </span>
                    <p className="font-display font-semibold text-lg text-on-dark mt-0.5">
                      {focusedService.name}
                    </p>
                  </div>
                  <span className="font-mono text-base font-semibold tabular-nums text-on-dark shrink-0">
                    {formatCurrencyBRL(focusedService.priceFrom)}
                  </span>
                </div>
              </div>

              <div className="px-5 py-4 border-t border-border-dark bg-dark-elevated">
                <p className="text-xs text-on-dark-muted leading-relaxed">
                  {focusedMedia.caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Layout mobile: acordeão com foto dentro de cada item */}
        <div className="lg:hidden divide-y divide-border-light border-b border-border-light">
          {SITE_CONFIG.services.map((service) => {
            const isSelected = selectedIds.includes(service.id);
            const isExpanded = expandedMobileId === service.id;
            const serviceMedia =
              MEDIA.services[service.id as keyof typeof MEDIA.services] ??
              MEDIA.services["lavagem-detalhada"];

            return (
              <div key={service.id} className="py-4">
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedMobileId(isExpanded ? null : service.id)}
                    aria-expanded={isExpanded}
                    className="flex-1 min-h-[44px] flex items-center justify-between gap-3 text-left py-1 cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-xs tabular-nums text-on-light-muted">
                        {service.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display font-semibold text-lg leading-snug text-on-light">
                          {service.name}
                        </h3>
                        <div className="mt-0.5 flex items-center gap-2.5 font-mono text-xs tabular-nums text-on-light-muted">
                          <span>{service.duration}</span>
                          <span>·</span>
                          <span className="font-semibold text-accent-ink">
                            {formatCurrencyBRL(service.priceFrom)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-4 h-4 text-on-light-muted shrink-0 transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    aria-pressed={isSelected}
                    aria-label={
                      isSelected ? `Remover ${service.name}` : `Adicionar ${service.name}`
                    }
                    className={`shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-[6px] border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-on-light text-accent border-on-light"
                        : "bg-transparent text-on-light border-border-light-strong"
                    }`}
                  >
                    {isSelected ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-3 pl-7">
                    <div className="relative aspect-[16/10] w-full rounded-[6px] overflow-hidden border border-border-light bg-dark">
                      <Image
                        src={serviceMedia.src}
                        alt={serviceMedia.alt}
                        fill
                        sizes="(max-width: 1023px) 92vw, 460px"
                        placeholder="blur"
                        blurDataURL={DARK_BLUR_DATA_URL}
                        style={{ objectPosition: serviceMedia.objectPosition ?? "center" }}
                        className="object-cover studio-photo"
                      />
                    </div>
                    <p className="text-sm text-on-light-muted leading-relaxed">
                      {service.includes}
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`w-full min-h-[44px] rounded-[6px] text-sm font-semibold border transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                        isSelected
                          ? "bg-on-light text-accent border-on-light"
                          : "bg-light-elevated text-on-light border-border-light-strong"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Selecionado no agendamento</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>Adicionar serviço</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
