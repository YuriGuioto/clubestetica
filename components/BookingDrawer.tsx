"use client";

import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Info,
  MessageCircle,
  X,
} from "lucide-react";
import { SITE_CONFIG, formatCurrencyBRL } from "@/data/config";
import { isIsoDateSaturday } from "@/lib/schedule";
import { useScheduleDays } from "@/lib/useScheduleDays";
import {
  buildBookingMessage,
  buildWhatsAppUrl,
  type BookingPeriod,
} from "@/lib/whatsapp";
import { MercosulPlateInput } from "@/components/MercosulPlateInput";

const customerSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Informe seu nome para o agendamento."),
  carModelAndColor: z
    .string()
    .trim()
    .min(3, "Informe o modelo e a cor do veículo (ex: Corolla Prata)."),
  licensePlate: z
    .string()
    .trim()
    .refine(
      (val) => val.length === 0 || /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/.test(val.toUpperCase()),
      "Placa inválida. Use 7 caracteres (ex: ABC1D23) ou deixe em branco."
    ),
  notes: z.string().max(280, "Use no máximo 280 caracteres.").optional(),
});

type CustomerFormValues = z.infer<typeof customerSchema>;

interface BookingDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedServiceIds: string[];
  onToggleService: (id: string) => void;
  step: 1 | 2 | 3;
  onStepChange: (step: 1 | 2 | 3) => void;
  selectedDate: string;
  onDateChange: (isoDate: string) => void;
}

export function BookingDrawer({
  open,
  onOpenChange,
  selectedServiceIds,
  onToggleService,
  step,
  onStepChange,
  selectedDate,
  onDateChange,
}: BookingDrawerProps) {
  const days = useScheduleDays();
  const [period, setPeriod] = useState<BookingPeriod>("manha");
  const dateButtonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    mode: "onTouched",
    defaultValues: {
      customerName: "",
      carModelAndColor: "",
      licensePlate: "",
      notes: "",
    },
  });

  const isSaturday = isIsoDateSaturday(selectedDate);
  const effectivePeriod: BookingPeriod = isSaturday ? "manha" : period;

  const handleSelectDate = (iso: string) => {
    onDateChange(iso);
    if (isIsoDateSaturday(iso) && period === "tarde") {
      setPeriod("manha");
    }
  };

  const handleDateKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const direction = e.key === "ArrowRight" ? 1 : -1;
    let nextIndex = currentIndex + direction;
    while (nextIndex >= 0 && nextIndex < days.length) {
      if (!days[nextIndex].disabled) {
        handleSelectDate(days[nextIndex].iso);
        dateButtonsRef.current[nextIndex]?.focus();
        break;
      }
      nextIndex += direction;
    }
  };

  const selectedServices = SITE_CONFIG.services.filter((s) =>
    selectedServiceIds.includes(s.id)
  );
  const estimatedTotal = selectedServices.reduce((sum, s) => sum + s.priceFrom, 0);

  const watchedValues = useWatch({ control });
  const previewMessage = buildBookingMessage({
    serviceNames: selectedServices.map((s) => s.name),
    estimatedTotal,
    date: selectedDate,
    period: effectivePeriod,
    customerName: watchedValues.customerName || "",
    carModelAndColor: watchedValues.carModelAndColor || "",
    licensePlate: watchedValues.licensePlate || "",
    notes: watchedValues.notes || "",
  });

  const onConfirmWhatsApp = (data: CustomerFormValues) => {
    const finalMessage = buildBookingMessage({
      serviceNames: selectedServices.map((s) => s.name),
      estimatedTotal,
      date: selectedDate,
      period: effectivePeriod,
      customerName: data.customerName,
      carModelAndColor: data.carModelAndColor,
      licensePlate: data.licensePlate,
      notes: data.notes,
    });
    const url = buildWhatsAppUrl(finalMessage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const progressPercent = step === 1 ? 33.33 : step === 2 ? 66.66 : 100;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75" />

        <Dialog.Content
          aria-describedby="booking-drawer-desc"
          className="fixed inset-y-0 right-0 z-50 w-full sm:w-[520px] bg-dark border-l border-border-dark flex flex-col focus:outline-none"
        >
          {/* Barra de progresso fina no topo */}
          <div className="h-[2px] w-full bg-white/10 shrink-0">
            <div
              className="h-full bg-accent transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Cabeçalho fixo do drawer */}
          <div className="px-5 sm:px-6 py-4 border-b border-border-dark flex items-center justify-between gap-4 shrink-0">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                <span>Passo {step} de 3</span>
                <span className="text-white/20">·</span>
                <span className="text-on-dark-muted">
                  {step === 1
                    ? "Serviços"
                    : step === 2
                      ? "Data e período"
                      : "Seus dados e revisão"}
                </span>
              </div>
              <Dialog.Title className="font-display font-semibold text-xl text-on-dark mt-0.5">
                Agendar no {SITE_CONFIG.shortName}
              </Dialog.Title>
              <Dialog.Description id="booking-drawer-desc" className="sr-only">
                Fluxo em 3 passos para montar sua solicitação de agendamento no WhatsApp.
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Fechar agendamento"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-border-dark text-on-dark-muted hover:text-on-dark hover:border-border-dark-strong transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Navegação clicável dos passos */}
          <div className="px-5 sm:px-6 py-2.5 border-b border-border-dark bg-dark-elevated flex items-center gap-2 text-xs shrink-0">
            {([1, 2, 3] as const).map((s) => {
              const label = s === 1 ? "01 Serviços" : s === 2 ? "02 Data" : "03 Dados";
              const disabled = s > 1 && selectedServiceIds.length === 0;
              return (
                <button
                  key={s}
                  type="button"
                  disabled={disabled}
                  onClick={() => onStepChange(s)}
                  className={`px-2.5 py-1.5 rounded-[6px] font-mono text-[11px] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    step === s
                      ? "bg-accent-soft-dark text-accent border border-accent/40"
                      : "text-on-dark-muted hover:text-on-dark border border-transparent"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Conteúdo rolável */}
          <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-6">
            {/* PASSO 1: SERVIÇOS */}
            {step === 1 && (
              <div className="space-y-4">
                <p className="text-sm text-on-dark-muted">
                  Marque os procedimentos desejados. Você pode combinar mais de um serviço no mesmo
                  atendimento.
                </p>

                <div className="divide-y divide-border-dark border-y border-border-dark">
                  {SITE_CONFIG.services.map((service) => {
                    const isChecked = selectedServiceIds.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => onToggleService(service.id)}
                        aria-pressed={isChecked}
                        className={`w-full py-3.5 px-2 flex items-start justify-between gap-4 text-left transition-colors cursor-pointer rounded-[6px] ${
                          isChecked ? "bg-accent-soft-dark/60" : "hover:bg-white/[0.03]"
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 w-5 h-5 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? "bg-accent border-accent text-dark"
                                : "border-border-dark-strong bg-transparent"
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-on-dark">{service.name}</p>
                            <p className="mt-0.5 font-mono text-xs text-on-dark-muted tabular-nums">
                              {service.duration}
                            </p>
                          </div>
                        </div>

                        <span className="font-mono text-sm font-semibold tabular-nums text-accent shrink-0">
                          {formatCurrencyBRL(service.priceFrom)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {selectedServices.length > 0 && (
                  <div className="flex items-center justify-between pt-2 text-sm">
                    <span className="text-on-dark-muted">
                      Estimativa inicial ({selectedServices.length}{" "}
                      {selectedServices.length === 1 ? "item" : "itens"})
                    </span>
                    <span className="font-mono text-base font-semibold tabular-nums text-accent">
                      {formatCurrencyBRL(estimatedTotal)}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* PASSO 2: DATA E PERÍODO */}
            {step === 2 && (
              <div className="space-y-7">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-medium text-on-dark flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" aria-hidden="true" />
                      <span>Escolha o dia</span>
                    </label>
                    <span className="font-mono text-[11px] text-on-dark-muted">
                      Próximos 14 dias
                    </span>
                  </div>

                  <div
                    role="radiogroup"
                    aria-label="Selecionar data nos próximos 14 dias"
                    className="flex gap-2 overflow-x-auto pb-2 no-scrollbar snap-x"
                  >
                    {days.map((day, idx) => {
                      const isSelected = selectedDate === day.iso;
                      return (
                        <button
                          key={day.iso}
                          ref={(el) => {
                            dateButtonsRef.current[idx] = el;
                          }}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          disabled={day.disabled}
                          onClick={() => handleSelectDate(day.iso)}
                          onKeyDown={(e) => handleDateKeyDown(e, idx)}
                          className={`snap-start shrink-0 w-[68px] min-h-[78px] rounded-[6px] border flex flex-col items-center justify-center gap-0.5 transition-colors ${
                            day.disabled
                              ? "border-border-dark bg-white/[0.02] text-white/25 cursor-not-allowed"
                              : isSelected
                                ? "border-accent bg-accent text-dark cursor-pointer"
                                : "border-border-dark-strong bg-dark-elevated text-on-dark hover:border-white/40 cursor-pointer"
                          }`}
                        >
                          <span className="text-[10px] uppercase tracking-wider opacity-80">
                            {day.isToday ? "Hoje" : day.weekdayShort}
                          </span>
                          <span className="font-mono text-lg font-semibold tabular-nums leading-tight">
                            {day.dayNumber}
                          </span>
                          <span className="text-[10px] uppercase opacity-75">
                            {day.disabled ? "Fech." : day.monthShort}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-on-dark-muted">
                    Domingos fechados. Use as setas do teclado ou deslize para escolher a data.
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-on-dark flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-accent" aria-hidden="true" />
                    <span>Período preferido</span>
                  </label>

                  <ToggleGroup.Root
                    type="single"
                    value={effectivePeriod}
                    onValueChange={(value) => {
                      if (value === "manha" || value === "tarde") {
                        setPeriod(value);
                      }
                    }}
                    aria-label="Período do atendimento"
                    className="grid grid-cols-2 gap-2.5"
                  >
                    <ToggleGroup.Item
                      value="manha"
                      className={`min-h-[56px] px-4 py-3 rounded-[6px] border text-left transition-colors cursor-pointer ${
                        effectivePeriod === "manha"
                          ? "border-accent bg-accent-soft-dark text-on-dark"
                          : "border-border-dark-strong bg-dark-elevated text-on-dark-muted hover:text-on-dark"
                      }`}
                    >
                      <span className="block text-sm font-semibold text-on-dark">Manhã</span>
                      <span className="block font-mono text-xs text-on-dark-muted mt-0.5">
                        {isSaturday ? "08:00 – 13:00" : "08:00 – 12:00"}
                      </span>
                    </ToggleGroup.Item>

                    <ToggleGroup.Item
                      value="tarde"
                      disabled={isSaturday}
                      className={`min-h-[56px] px-4 py-3 rounded-[6px] border text-left transition-colors ${
                        isSaturday
                          ? "border-border-dark bg-white/[0.02] text-white/30 cursor-not-allowed"
                          : effectivePeriod === "tarde"
                            ? "border-accent bg-accent-soft-dark text-on-dark cursor-pointer"
                            : "border-border-dark-strong bg-dark-elevated text-on-dark-muted hover:text-on-dark cursor-pointer"
                      }`}
                    >
                      <span className="block text-sm font-semibold">Tarde</span>
                      <span className="block font-mono text-xs opacity-75 mt-0.5">
                        {isSaturday ? "Fechado após 13h" : "13:00 – 18:00"}
                      </span>
                    </ToggleGroup.Item>
                  </ToggleGroup.Root>

                  {isSaturday && (
                    <p className="mt-2.5 text-xs text-on-dark-muted">
                      Aos sábados o atendimento funciona das 08:00 às 13:00.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* PASSO 3: DADOS + PLACA MERCOSUL + PRÉVIA WHATSAPP */}
            {step === 3 && (
              <form
                id="booking-step3-form"
                onSubmit={handleSubmit(onConfirmWhatsApp)}
                noValidate
                className="space-y-5"
              >
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-on-dark-muted mb-1.5"
                  >
                    Seu nome <span className="text-accent">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Como prefere ser chamado"
                    aria-invalid={Boolean(errors.customerName)}
                    aria-describedby={errors.customerName ? "booking-name-error" : undefined}
                    className={`input-dark ${errors.customerName ? "!border-red-400" : ""}`}
                    {...register("customerName")}
                  />
                  {errors.customerName && (
                    <p id="booking-name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.customerName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-car"
                    className="block text-xs font-medium text-on-dark-muted mb-1.5"
                  >
                    Modelo e cor do veículo <span className="text-accent">*</span>
                  </label>
                  <input
                    id="booking-car"
                    type="text"
                    placeholder="Ex: Audi Q3 Branco, RAM Rampage Grafite"
                    aria-invalid={Boolean(errors.carModelAndColor)}
                    aria-describedby={errors.carModelAndColor ? "booking-car-error" : undefined}
                    className={`input-dark ${errors.carModelAndColor ? "!border-red-400" : ""}`}
                    {...register("carModelAndColor")}
                  />
                  {errors.carModelAndColor && (
                    <p id="booking-car-error" className="mt-1.5 text-xs text-red-400">
                      {errors.carModelAndColor.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-plate"
                    className="block text-xs font-medium text-on-dark-muted mb-2"
                  >
                    Placa do veículo (opcional)
                  </label>
                  <Controller
                    control={control}
                    name="licensePlate"
                    render={({ field }) => (
                      <MercosulPlateInput
                        id="booking-plate"
                        value={field.value ?? ""}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={errors.licensePlate?.message}
                      />
                    )}
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium text-on-dark-muted mb-1.5"
                  >
                    Observações (opcional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    placeholder="Ex: mancha no banco, pelo de pet, preferência de horário..."
                    aria-invalid={Boolean(errors.notes)}
                    className="input-dark resize-none"
                    {...register("notes")}
                  />
                  {errors.notes && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.notes.message}</p>
                  )}
                </div>

                {/* Prévia da mensagem do WhatsApp em balão */}
                <div className="pt-2 border-t border-border-dark">
                  <p className="text-xs font-medium text-on-dark-muted mb-2 flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    <span>Prévia da mensagem no WhatsApp</span>
                  </p>
                  <div className="rounded-[8px] rounded-tl-[2px] bg-[#142419] border border-[#2a4a33] p-3.5 text-xs text-[#e3f2e7] whitespace-pre-line leading-relaxed font-sans">
                    {previewMessage}
                  </div>
                  <p className="mt-2.5 flex items-start gap-2 text-[11px] text-on-dark-muted">
                    <Info className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      O horário exato é confirmado pela nossa equipe diretamente no WhatsApp.
                    </span>
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Rodapé fixo de ações do drawer */}
          <div className="px-5 sm:px-6 py-4 border-t border-border-dark bg-dark-elevated flex items-center justify-between gap-3 shrink-0">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => onStepChange(step === 3 ? 2 : 1)}
                className="btn-secondary-dark"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Voltar</span>
              </button>
            ) : (
              <div className="text-xs text-on-dark-muted">
                {selectedServices.length === 0
                  ? "Selecione ao menos 1 serviço"
                  : `${selectedServices.length} selecionado${selectedServices.length > 1 ? "s" : ""}`}
              </div>
            )}

            {step === 1 && (
              <button
                type="button"
                disabled={selectedServices.length === 0}
                onClick={() => onStepChange(2)}
                className="btn-primary group"
              >
                <span>Escolher data</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            )}

            {step === 2 && (
              <button
                type="button"
                disabled={!selectedDate}
                onClick={() => onStepChange(3)}
                className="btn-primary group"
              >
                <span>Continuar</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            )}

            {step === 3 && (
              <button
                type="submit"
                form="booking-step3-form"
                className="btn-primary group"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Abrir no WhatsApp</span>
              </button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
