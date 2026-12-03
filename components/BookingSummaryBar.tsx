"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { SITE_CONFIG, formatCurrencyBRL } from "@/data/config";
import { STUDIO_EASE } from "@/components/Reveal";

interface BookingSummaryBarProps {
  selectedIds: string[];
  onClear: () => void;
  onContinue: () => void;
}

export function BookingSummaryBar({
  selectedIds,
  onClear,
  onContinue,
}: BookingSummaryBarProps) {
  const prefersReducedMotion = useReducedMotion();

  const selectedServices = SITE_CONFIG.services.filter((s) => selectedIds.includes(s.id));
  const totalEstimated = selectedServices.reduce((sum, s) => sum + s.priceFrom, 0);

  return (
    <AnimatePresence>
      {selectedServices.length > 0 && (
        <motion.div
          role="region"
          aria-label="Resumo dos serviços selecionados"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: STUDIO_EASE }}
          className="fixed bottom-0 inset-x-0 z-30 bg-dark border-t border-border-dark-strong"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onClear}
                aria-label="Limpar serviços selecionados"
                className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-border-dark text-on-dark-muted hover:text-on-dark hover:border-border-dark-strong transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="min-w-0">
                <p className="text-xs text-on-dark-muted truncate">
                  {selectedServices.length === 1
                    ? selectedServices[0].name
                    : `${selectedServices.length} serviços selecionados`}
                </p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[11px] text-on-dark-muted">Estimativa:</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={totalEstimated}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="font-mono text-sm sm:text-base font-semibold tabular-nums text-accent"
                    >
                      {formatCurrencyBRL(totalEstimated)}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onContinue}
              className="btn-primary group shrink-0 text-xs sm:text-sm px-3.5 sm:px-5"
            >
              <span>Continuar no WhatsApp</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
