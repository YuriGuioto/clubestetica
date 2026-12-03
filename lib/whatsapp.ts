import { SITE_CONFIG, formatCurrencyBRL } from "@/data/config";

export type BookingPeriod = "manha" | "tarde";

export interface BookingMessageInput {
  serviceNames: string[];
  estimatedTotal?: number;
  date: string; // YYYY-MM-DD
  period: BookingPeriod;
  customerName: string;
  carModelAndColor: string;
  licensePlate?: string;
  notes?: string;
}

const WEEKDAYS_PT = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];

/**
 * Converte "YYYY-MM-DD" para "12/12 (sexta-feira)".
 */
export function formatDateBRWithWeekday(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return isoDate;
  }

  const [yearStr, monthStr, dayStr] = isoDate.split("-");
  const dateObj = new Date(Number(yearStr), Number(monthStr) - 1, Number(dayStr));
  if (Number.isNaN(dateObj.getTime())) {
    return isoDate;
  }

  const weekday = WEEKDAYS_PT[dateObj.getDay()];
  return `${dayStr}/${monthStr} (${weekday})`;
}

export function formatPeriodLabel(period: BookingPeriod): string {
  return period === "manha" ? "Manhã (08h–12h)" : "Tarde (13h–18h)";
}

/**
 * Monta o texto limpo da mensagem de agendamento para o WhatsApp.
 */
export function buildBookingMessage(input: BookingMessageInput): string {
  const formattedDate = formatDateBRWithWeekday(input.date);
  const periodText = formatPeriodLabel(input.period);
  const servicesLabel =
    input.serviceNames.length > 0 ? input.serviceNames.join(", ") : "A definir";

  const lines = [
    `Olá! Gostaria de agendar no ${SITE_CONFIG.shortName}.`,
    `Serviços: ${servicesLabel}`,
  ];

  if (input.estimatedTotal && input.estimatedTotal > 0) {
    lines.push(`Estimativa inicial: a partir de ${formatCurrencyBRL(input.estimatedTotal)}`);
  }

  lines.push(`Data: ${formattedDate} · ${periodText}`);
  lines.push(`Nome: ${input.customerName.trim() || "—"}`);
  lines.push(`Veículo: ${input.carModelAndColor.trim() || "—"}`);

  if (input.licensePlate && input.licensePlate.trim().length > 0) {
    lines.push(`Placa: ${input.licensePlate.trim().toUpperCase()}`);
  }

  if (input.notes && input.notes.trim().length > 0) {
    lines.push(`Observações: ${input.notes.trim()}`);
  }

  return lines.join("\n");
}

/**
 * Gera a URL https://wa.me/{numero}?text=...
 * Se whatsappNumber ainda não estiver configurado, gera https://wa.me/?text=... sem número falso.
 */
export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const rawNumber = phoneNumber ?? SITE_CONFIG.whatsappNumber;
  const digitsOnly = rawNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return digitsOnly ? `https://wa.me/${digitsOnly}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export function buildQuickWhatsAppUrl(contextText?: string): string {
  const message = contextText
    ? `Olá! Vim pelo site do ${SITE_CONFIG.shortName} e gostaria de falar sobre: ${contextText}.`
    : `Olá! Vim pelo site do ${SITE_CONFIG.shortName} e gostaria de consultar horários disponíveis.`;

  return buildWhatsAppUrl(message);
}
