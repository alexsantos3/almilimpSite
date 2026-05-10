"use client";

import { Sparkles } from "lucide-react";
import Image from "next/image";
import Script from "next/script";
import { createElement } from "react";

declare global {
  interface Window {
    Typebot?: {
      initStandard: (config: { typebot: string }) => void;
    };
  }
}

const TYPEBOT_SCRIPT = "https://cdn.jsdelivr.net/npm/@typebot.io/js@0.3/dist/web.js";
const TYPEBOT_ID = process.env.NEXT_PUBLIC_TYPEBOT_ID ?? "typebot-orcamento-ficticio";

export function QuoteForm() {
  return (
    <section
      id="orcamento"
      className="py-20 md:py-32 bg-card/50 relative overflow-hidden"
    >
      <Script
        id="typebot-standard"
        src={TYPEBOT_SCRIPT}
        type="module"
        strategy="afterInteractive"
        onLoad={() => {
          window.Typebot?.initStandard({ typebot: TYPEBOT_ID });
        }}
      />

      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
          alt="Limpeza profissional"
          fill
          className="object-cover opacity-5"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 animate-slide-up">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold mb-4 shadow-lg">
            <Sparkles className="w-4 h-4" />
            Orcamento Online
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Envie seu orcamento de forma rapida e pratica
          </h2>
          <p className="text-muted-foreground text-lg text-pretty">
            Responda as perguntas abaixo e receba seu orcamento diretamente
            pelo WhatsApp.
          </p>
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-border">
          {createElement("typebot-standard", {
            style: { width: "100%", height: "600px" },
          })}
        </div>
      </div>
    </section>
  );
}
