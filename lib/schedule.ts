import { SITE_CONFIG } from "@/data/config";

export interface ScheduleDayOption {
  /** YYYY-MM-DD */
  iso: string;
  dayNumber: string;
  weekdayShort: string;
  weekdayFull: string;
  monthShort: string;
  isSunday: boolean;
  isSaturday: boolean;
  isToday: boolean;
  disabled: boolean;
}

const WEEKDAYS_SHORT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const WEEKDAYS_FULL = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];
const MONTHS_SHORT = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Gera os próximos N dias a partir de hoje (default 14 dias),
 * marcando domingos como desabilitados.
 */
export function getNextScheduleDays(count = 14, baseDate = new Date()): ScheduleDayOption[] {
  const start = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  const days: ScheduleDayOption[] = [];

  for (let i = 0; i < count; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const dayOfWeek = d.getDay();
    const isSunday = dayOfWeek === 0;
    const isSaturday = dayOfWeek === 6;
    const iso = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

    days.push({
      iso,
      dayNumber: pad2(d.getDate()),
      weekdayShort: WEEKDAYS_SHORT[dayOfWeek],
      weekdayFull: WEEKDAYS_FULL[dayOfWeek],
      monthShort: MONTHS_SHORT[d.getMonth()],
      isSunday,
      isSaturday,
      isToday: i === 0,
      disabled: isSunday,
    });
  }

  return days;
}

export function getFirstAvailableIsoDate(days: ScheduleDayOption[]): string {
  return days.find((d) => !d.disabled)?.iso ?? "";
}

export function isIsoDateSaturday(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d).getDay() === 6;
}

export interface BusinessOpenStatus {
  isOpen: boolean;
  dayIndex: number;
  label: string;
  detail: string;
}

/**
 * Calcula no cliente se o estúdio está aberto agora no fuso de Ribeirão Preto (America/Sao_Paulo).
 */
export function getCurrentBusinessStatus(now = new Date()): BusinessOpenStatus {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const weekdayPart = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourPart = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minutePart = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const dayIndex = weekdayMap[weekdayPart] ?? now.getDay();
  const currentMinutes = (hourPart === 24 ? 0 : hourPart) * 60 + minutePart;

  const todaySchedule = SITE_CONFIG.weeklySchedule.find((s) => s.dayIndex === dayIndex);

  if (
    todaySchedule &&
    todaySchedule.openMinutes !== undefined &&
    todaySchedule.closeMinutes !== undefined &&
    currentMinutes >= todaySchedule.openMinutes &&
    currentMinutes < todaySchedule.closeMinutes
  ) {
    return {
      isOpen: true,
      dayIndex,
      label: "Aberto agora",
      detail: `Fecha às ${todaySchedule.closes}`,
    };
  }

  return {
    isOpen: false,
    dayIndex,
    label: "Fechado agora",
    detail:
      todaySchedule && todaySchedule.opens && currentMinutes < (todaySchedule.openMinutes ?? 0)
        ? `Abre hoje às ${todaySchedule.opens}`
        : dayIndex === 6 || dayIndex === 0
          ? "Abre segunda às 08:00"
          : "Abre amanhã às 08:00",
  };
}
