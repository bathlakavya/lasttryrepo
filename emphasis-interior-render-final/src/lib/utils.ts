import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  const text = encodeURIComponent(
    message || "Hello Emphasis Interior, I would like to discuss an interior design project in Patna."
  );
  if (!digits || digits.length < 10) {
    return "#whatsapp-placeholder";
  }
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}?text=${text}`;
}

export function buildTelUrl(rawNumber: string): string {
  const cleaned = rawNumber.replace(/[^\d+]/g, "");
  return cleaned.length >= 10 ? `tel:${cleaned}` : "#phone-placeholder";
}

export function getStoredUtm(): {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
} {
  if (typeof window === "undefined") return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");
    const utmMedium = params.get("utm_medium");
    const utmCampaign = params.get("utm_campaign");

    if (utmSource || utmMedium || utmCampaign) {
      const data = {
        utm_source: utmSource || undefined,
        utm_medium: utmMedium || undefined,
        utm_campaign: utmCampaign || undefined,
      };
      sessionStorage.setItem("ei_utm", JSON.stringify(data));
      return data;
    }

    const stored = sessionStorage.getItem("ei_utm");
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function formatDate(value?: string | null): string {
  if (!value) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}
