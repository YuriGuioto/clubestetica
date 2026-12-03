"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { DARK_BLUR_DATA_URL, MEDIA } from "@/data/media";

interface HeaderProps {
  hasMediaSection: boolean;
  onOpenBooking: () => void;
}

export function Header({ hasMediaSection, onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "#servicos", label: "Serviços" },
    { href: "#como-funciona", label: "Como funciona" },
    ...(hasMediaSection ? [{ href: "#resultados", label: "Resultados" }] : []),
    { href: "#localizacao", label: "Localização" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-dark border-b border-border-dark"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        <a
          href="#"
          className="flex items-center gap-3 min-w-0 group focus-visible:rounded-[6px]"
          aria-label={SITE_CONFIG.businessName}
        >
          <Image
            src={MEDIA.logo.src}
            alt={MEDIA.logo.alt}
            width={38}
            height={38}
            placeholder="blur"
            blurDataURL={DARK_BLUR_DATA_URL}
            className="w-9 h-9 rounded-full object-cover border border-border-dark shrink-0"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-display font-semibold text-[15px] tracking-[-0.02em] text-on-dark">
              {SITE_CONFIG.shortName}
            </span>
            <span className="text-[11px] text-on-dark-muted mt-0.5 tracking-wide">
              {SITE_CONFIG.tagline}
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-on-dark-muted hover:text-on-dark transition-colors duration-200 py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn-primary group !min-h-[40px] !py-2 !px-4 text-sm"
          >
            <span>Agendar</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <Dialog.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Abrir menu"
                className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-border-dark-strong text-on-dark hover:bg-white/5 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-50 w-[min(320px,88vw)] bg-dark border-l border-border-dark flex flex-col justify-between p-6 focus:outline-none"
              >
                <div>
                  <div className="flex items-center justify-between pb-5 border-b border-border-dark">
                    <Dialog.Title className="font-display font-semibold text-base text-on-dark">
                      {SITE_CONFIG.shortName}
                    </Dialog.Title>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Fechar menu"
                        className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-border-dark text-on-dark-muted hover:text-on-dark cursor-pointer"
                      >
                        <X className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <nav aria-label="Menu mobile" className="mt-6 flex flex-col">
                    {navItems.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="min-h-[48px] flex items-center justify-between border-b border-border-dark text-base text-on-dark hover:text-accent transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 text-on-dark-muted" aria-hidden="true" />
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="pt-6 border-t border-border-dark space-y-4">
                  <div className="text-xs text-on-dark-muted space-y-1">
                    <p>{SITE_CONFIG.address.short}</p>
                    <p>{SITE_CONFIG.hoursSummary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenBooking();
                    }}
                    className="btn-primary w-full"
                  >
                    <span>Agendar horário</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
