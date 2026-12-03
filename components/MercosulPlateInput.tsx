"use client";

import type { ChangeEvent } from "react";

interface MercosulPlateInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
}

/**
 * Campo estilizado como placa padrão Mercosul (usado uma única vez no fluxo de agendamento).
 */
export function MercosulPlateInput({
  id,
  value,
  onChange,
  onBlur,
  error,
}: MercosulPlateInputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 7);
    onChange(cleaned);
  };

  return (
    <div>
      <div
        className={`w-full max-w-[248px] rounded-[6px] overflow-hidden border transition-colors bg-[#f4f5f7] ${
          error
            ? "border-red-400"
            : "border-white/25 focus-within:border-accent"
        }`}
      >
        {/* Faixa azul Mercosul */}
        <div className="bg-[#003399] px-2.5 py-1 flex items-center justify-between text-white select-none">
          <span className="font-mono text-[9px] font-semibold tracking-wider opacity-90">
            MERCOSUL
          </span>
          <span className="font-sans text-[10px] font-semibold tracking-[0.18em]">
            BRASIL
          </span>
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-4 h-2.5 rounded-[2px] bg-[#009b3a] relative overflow-hidden"
          >
            <span className="w-2.5 h-1.5 bg-[#ffdf00] rotate-45 block" />
          </span>
        </div>

        {/* Corpo da placa */}
        <div className="relative flex items-center px-2.5 py-1.5">
          <span
            aria-hidden="true"
            className="font-mono text-[11px] font-bold text-[#003399] select-none mr-2 self-end pb-0.5"
          >
            BR
          </span>
          <input
            id={id}
            type="text"
            inputMode="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={7}
            value={value}
            onChange={handleChange}
            onBlur={onBlur}
            placeholder="ABC1D23"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : `${id}-hint`}
            className="w-full bg-transparent text-center font-mono text-[22px] font-bold tracking-[0.2em] uppercase text-[#111317] placeholder:text-[#111317]/25 focus:outline-none leading-none py-1"
          />
        </div>
      </div>

      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      ) : (
        <p id={`${id}-hint`} className="mt-1.5 text-[11px] text-on-dark-muted">
          Opcional · formato Mercosul ou antigo (7 caracteres).
        </p>
      )}
    </div>
  );
}
