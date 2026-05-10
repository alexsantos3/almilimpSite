"use client";

import { createWhatsAppLink } from "@/lib/site-config";

const WHATSAPP_LINK = createWhatsAppLink(
  "Ola! Gostaria de solicitar um orcamento.",
);

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-12 h-12 md:w-14 md:h-14 bg-white border-[0.125px] border-accent/30 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all group"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <img
        src="/wppLogo.png"
        alt="WhatsApp"
        className="w-12 h-12 md:w-14 md:h-14"
      />
      <span className="absolute inset-1 rounded-full bg-accent animate-ping opacity-30" />
      <span className="absolute right-full mr-4 px-4 py-2 bg-card text-foreground text-sm font-medium rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Fale pelo WhatsApp
      </span>
    </a>
  );
}
