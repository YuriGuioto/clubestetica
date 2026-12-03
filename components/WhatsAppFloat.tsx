"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { STUDIO_EASE } from "@/components/Reveal";

interface WhatsAppFloatProps {
  hasSummaryBar: boolean;
}

export function WhatsAppFloat({ hasSummaryBar }: WhatsAppFloatProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById("hero");
      const threshold = heroEl ? heroEl.offsetHeight * 0.85 : 600;
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={buildQuickWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar pelo WhatsApp"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: STUDIO_EASE }}
          className={`fixed right-5 z-30 inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-[6px] bg-dark-elevated border border-border-dark-strong text-on-dark hover:border-accent hover:text-accent transition-all duration-200 ${
            hasSummaryBar ? "bottom-20" : "bottom-5"
          }`}
        >
          <MessageCircle className="w-4 h-4 text-accent" aria-hidden="true" />
          <span className="hidden sm:inline text-xs font-medium">WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
