"use client";

import { useSyncExternalStore } from "react";
import { MapPin, MessageCircle, Navigation } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { getCurrentBusinessStatus, type BusinessOpenStatus } from "@/lib/schedule";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

let cachedMinuteKey = -1;
let cachedStatus: BusinessOpenStatus | null = null;

function subscribeToMinuteClock(onStoreChange: () => void) {
  const interval = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(interval);
}

function getClientBusinessStatusSnapshot(): BusinessOpenStatus {
  const minuteKey = Math.floor(Date.now() / 60_000);
  if (minuteKey !== cachedMinuteKey || !cachedStatus) {
    cachedMinuteKey = minuteKey;
    cachedStatus = getCurrentBusinessStatus();
  }
  return cachedStatus;
}

function getServerBusinessStatusSnapshot(): BusinessOpenStatus | null {
  return null;
}

export function LocationSection() {
  const status = useSyncExternalStore(
    subscribeToMinuteClock,
    getClientBusinessStatusSnapshot,
    getServerBusinessStatusSnapshot
  );

  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-heading"
      className="dark-grain bg-dark text-on-dark py-16 md:py-24 lg:py-32 border-b border-border-dark"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Mapa estilizado em tema escuro */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="relative aspect-[16/11] w-full rounded-[8px] overflow-hidden border border-border-dark bg-dark-elevated">
              <iframe
                title={`Mapa de localização — ${SITE_CONFIG.businessName}`}
                src={SITE_CONFIG.address.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                style={{
                  filter: "grayscale(100%) invert(92%) contrast(88%)",
                }}
              />
            </div>
          </div>

          {/* Endereço, horários da semana e ações */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-on-dark-muted">
                Localização e horários
              </p>
              <h2 id="localizacao-heading" className="heading-section mt-2 text-on-dark">
                Alto da Boa Vista, Ribeirão Preto
              </h2>

              <div className="mt-5 flex items-start gap-2.5 text-sm text-on-dark-muted">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {SITE_CONFIG.address.full}
                </address>
              </div>

              {/* Status calculado no cliente */}
              <div className="mt-6 flex items-center gap-2.5 text-xs">
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    status?.isOpen ? "bg-accent" : "bg-white/35"
                  }`}
                />
                <span className="font-medium text-on-dark">
                  {status ? status.label : "Horário de funcionamento"}
                </span>
                {status && (
                  <>
                    <span className="text-white/25" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-on-dark-muted">{status.detail}</span>
                  </>
                )}
              </div>

              {/* Grade semanal com dia atual destacado */}
              <dl className="mt-4 divide-y divide-border-dark border-y border-border-dark text-sm">
                {SITE_CONFIG.weeklySchedule.map((item) => {
                  const isToday = status?.dayIndex === item.dayIndex;
                  return (
                    <div
                      key={item.dayIndex}
                      className={`py-2.5 flex items-center justify-between gap-4 ${
                        isToday ? "text-on-dark font-medium" : "text-on-dark-muted"
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{item.label}</span>
                        {isToday && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                            Hoje
                          </span>
                        )}
                      </dt>
                      <dd
                        className={`font-mono text-xs tabular-nums ${
                          item.hours === "Fechado"
                            ? "text-white/35"
                            : isToday
                              ? "text-accent"
                              : "text-on-dark-muted"
                        }`}
                      >
                        {item.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href={SITE_CONFIG.address.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-dark flex-1"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Como chegar</span>
              </a>
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
