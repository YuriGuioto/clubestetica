"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play, MoveHorizontal } from "lucide-react";
import {
  DARK_BLUR_DATA_URL,
  MEDIA,
  type BeforeAfterPair,
  type VideoMediaItem,
} from "@/data/media";
import { Reveal } from "@/components/Reveal";

function VerticalVideoCard({
  item,
  isPlaying,
  onTogglePlay,
  registerRef,
}: {
  item: VideoMediaItem;
  isPlaying: boolean;
  onTogglePlay: (id: string) => void;
  registerRef: (id: string, el: HTMLVideoElement | null) => void;
}) {
  return (
    <article className="snap-start shrink-0 w-[264px] sm:w-[292px] md:w-[310px] flex flex-col">
      <div className="relative aspect-[9/14] w-full rounded-[8px] overflow-hidden border border-border-dark bg-dark-elevated">
        <video
          ref={(el) => registerRef(item.id, el)}
          src={item.poster ? item.src : `${item.src}#t=0.1`}
          poster={item.poster}
          playsInline
          preload={item.poster ? "none" : "metadata"}
          loop
          muted={false}
          onClick={() => onTogglePlay(item.id)}
          className="w-full h-full object-cover studio-photo cursor-pointer"
        />

        {!isPlaying && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(0deg, rgba(14,15,16,0.78) 0%, rgba(14,15,16,0.12) 45%, rgba(14,15,16,0.25) 100%)",
            }}
          />
        )}

        <button
          type="button"
          onClick={() => onTogglePlay(item.id)}
          aria-label={isPlaying ? `Pausar vídeo: ${item.title}` : `Reproduzir vídeo: ${item.title}`}
          className={`absolute bottom-3.5 right-3.5 inline-flex items-center justify-center w-11 h-11 rounded-[6px] border transition-colors cursor-pointer ${
            isPlaying
              ? "bg-dark/80 border-border-dark-strong text-on-dark hover:bg-dark"
              : "bg-accent border-accent text-dark hover:bg-accent-hover"
          }`}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
          )}
        </button>

        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-dark/85 border border-border-dark text-[11px] font-mono text-on-dark">
          {item.service}
        </div>
      </div>

      <div className="mt-3 pr-2">
        <h3 className="font-display font-semibold text-base text-on-dark">
          {item.title}
        </h3>
        <p className="mt-1 text-xs text-on-dark-muted leading-relaxed">
          {item.caption}
        </p>
      </div>
    </article>
  );
}

function BeforeAfterSlider({ item }: { item: BeforeAfterPair }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  return (
    <article className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) {
            updateFromClientX(e.clientX);
          }
        }}
        className="relative aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-border-dark bg-dark-elevated select-none touch-none cursor-ew-resize"
      >
        {/* Depois (base) */}
        <Image
          src={item.afterImage}
          alt={item.afterAlt ?? `Depois: ${item.title}`}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          placeholder="blur"
          blurDataURL={DARK_BLUR_DATA_URL}
          className="object-cover studio-photo"
        />

        {/* Antes (recorte dinâmico) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.beforeImage}
            alt={item.beforeAlt ?? `Antes: ${item.title}`}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            placeholder="blur"
            blurDataURL={DARK_BLUR_DATA_URL}
            className="object-cover studio-photo"
          />
        </div>

        {/* Rótulos discretos */}
        <span className="absolute top-3 left-3 px-2 py-0.5 rounded-[4px] bg-dark/85 border border-border-dark font-mono text-[10px] uppercase tracking-wider text-on-dark">
          Antes
        </span>
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-[4px] bg-dark/85 border border-border-dark font-mono text-[10px] uppercase tracking-wider text-accent">
          Depois
        </span>

        {/* Linha divisória fina + handle */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-px bg-white/85 pointer-events-none"
          style={{ left: `${position}%` }}
        />
        <button
          type="button"
          role="slider"
          aria-label={`Comparar antes e depois de ${item.title}`}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 4));
            if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 4));
          }}
          style={{ left: `${position}%` }}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-dark border border-white/80 text-on-dark flex items-center justify-center cursor-ew-resize"
        >
          <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h3 className="font-display font-semibold text-base text-on-dark">
            {item.title}
          </h3>
          {item.notes && (
            <p className="mt-0.5 text-xs text-on-dark-muted">{item.notes}</p>
          )}
        </div>
        <span className="font-mono text-xs text-accent shrink-0">
          {item.service}
        </span>
      </div>
    </article>
  );
}

export function MediaResultsSection() {
  const videos = MEDIA.videos.filter((v) => Boolean(v.src));
  const validBeforeAfter = MEDIA.beforeAfter.filter(
    (item) => Boolean(item.beforeImage?.trim()) && Boolean(item.afterImage?.trim())
  );

  const [playingId, setPlayingId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Regra de conteúdo: sem dados reais, a seção não renderiza.
  if (videos.length === 0 && validBeforeAfter.length === 0) {
    return null;
  }

  const handleTogglePlay = (id: string) => {
    const target = videoRefs.current[id];
    if (!target) return;

    if (playingId === id && !target.paused) {
      target.pause();
      setPlayingId(null);
      return;
    }

    // Pausa outros vídeos abertos
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) {
        el.pause();
      }
    });

    target.play().then(
      () => setPlayingId(id),
      () => setPlayingId(null)
    );
  };

  return (
    <section
      id="resultados"
      aria-labelledby="resultados-heading"
      className="dark-grain bg-dark text-on-dark py-16 md:py-24 lg:py-32 border-b border-border-dark"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-on-dark-muted">
              No box e na entrega
            </p>
            <h2 id="resultados-heading" className="heading-section mt-2 text-on-dark">
              Resultados reais em vídeo
            </h2>
          </div>
          <p className="text-sm text-on-dark-muted max-w-md">
            Registros diretos do nosso dia a dia no estúdio. Toque em qualquer vídeo para
            assistir.
          </p>
        </Reveal>

        {videos.length > 0 && (
          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
            {videos.map((video) => (
              <VerticalVideoCard
                key={video.id}
                item={video}
                isPlaying={playingId === video.id}
                onTogglePlay={handleTogglePlay}
                registerRef={(id, el) => {
                  videoRefs.current[id] = el;
                }}
              />
            ))}
          </div>
        )}

        {validBeforeAfter.length > 0 && (
          <div className={videos.length > 0 ? "mt-16 pt-14 border-t border-border-dark" : ""}>
            <div className="mb-8">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-on-dark-muted">
                Comparativo
              </p>
              <h3 className="font-display font-semibold text-2xl tracking-[-0.02em] text-on-dark mt-1">
                Antes e depois
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {validBeforeAfter.map((pair) => (
                <BeforeAfterSlider key={pair.id} item={pair} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
