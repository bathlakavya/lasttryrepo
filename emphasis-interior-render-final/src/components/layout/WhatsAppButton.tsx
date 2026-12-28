"use client";

import { MessageCircle } from "lucide-react";
import { STUDIO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function WhatsAppButton() {
  const url = buildWhatsAppUrl(STUDIO.whatsapp);
  const isPlaceholder = url.startsWith("#");

  return (
    <a
      href={isPlaceholder ? "/contact" : url}
      target={isPlaceholder ? undefined : "_blank"}
      rel={isPlaceholder ? undefined : "noopener noreferrer"}
      aria-label="Chat with Emphasis Interior on WhatsApp"
      className="fixed bottom-5 right-5 z-[85] flex items-center gap-2.5 border border-gold/70 bg-charcoal-deep/90 px-4 py-3 text-[10px] uppercase tracking-[0.22em] text-ivory backdrop-blur-md hover:bg-gold hover:text-charcoal-deep transition-colors duration-300 shadow-lg"
    >
      <MessageCircle className="h-4 w-4 text-gold group-hover:text-charcoal-deep" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
