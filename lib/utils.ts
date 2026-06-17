import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function wa(number: string, msg: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}

export function tel(phone: string): string {
  return `tel:${phone.replace(/\s/g, "")}`;
}

export function todayStatus(
  hours: { day: string; open: string | null; close: string | null; closed: boolean }[]
): { open: boolean; label: string } {
  const days = ["Domenica","Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato"];
  const now = new Date();
  const dayIdx = now.getDay();
  const cur = now.getHours() * 60 + now.getMinutes();

  const toMin = (t: string): number => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };

  // Check yesterday's past-midnight window
  const yestName = days[(dayIdx + 6) % 7];
  const yest = hours.find(h => h.day === yestName);
  if (yest && !yest.closed && yest.close && yest.open) {
    const ch = parseInt(yest.close.split(":")[0]);
    const oh = parseInt(yest.open.split(":")[0]);
    if (ch < oh && cur < toMin(yest.close)) {
      return { open: true, label: `Aperto · chiude alle ${yest.close}` };
    }
  }

  const todayName = days[dayIdx];
  const today = hours.find(h => h.day === todayName);
  if (!today || today.closed || !today.open || !today.close) {
    return { open: false, label: "Oggi chiuso" };
  }

  const openMin = toMin(today.open);
  const ch = parseInt(today.close.split(":")[0]);
  const oh = parseInt(today.open.split(":")[0]);
  const closeMin = ch < oh ? (ch + 24) * 60 + parseInt(today.close.split(":")[1]) : toMin(today.close);

  if (cur >= openMin && cur < closeMin) return { open: true, label: `Aperto · chiude alle ${today.close}` };
  if (cur < openMin) return { open: false, label: `Apre oggi alle ${today.open}` };
  return { open: false, label: "Riapre domani alle 17:00" };
}
