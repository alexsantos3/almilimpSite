"use client";

import { Button } from "@/components/ui/button";
import { createWhatsAppLink, siteConfig } from "@/lib/site-config";
import {
  Building2,
  CheckCircle,
  Clock,
  FileText,
  Phone,
  Shield,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

const WHATSAPP_LINK = createWhatsAppLink(
  "Ola! Gostaria de solicitar um orcamento.",
);

const features = [
  { icon: Shield, text: "Produtos certificados ANVISA" },
  { icon: Sparkles, text: "Remocao de acaros e bacterias" },
  { icon: Clock, text: "Desde 2019" },
  { icon: Building2, text: "Atendemos pessoa fisica e juridica" },
];

const specialties = [
  "Limpeza e higienizacao de estofados",
  "Impermeabilizacao de estofados",
  "Tratamento de maus odores",
];

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-start pt-12 lg:pt-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=80"
          alt="Sofa limpo"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
      </div>

      <div className="container mx-auto px-4 relative z-1">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-in-left">
            <div className="space-y-4">
              <span className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold shadow-lg mt-12">
                Especialista em:
              </span>

              <ul className="space-y-2 mt-2">
                {specialties.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-lg font-medium animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CheckCircle className="w-5 h-5 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance mt-4">
                Seu estofado limpo, sua{" "}
                <span className="text-primary">saude protegida</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl text-pretty">
                Higienizacao profunda de sofas, colchoes, cadeiras e estofados
                automotivos. Eliminamos acaros, bacterias e fungos, trazendo
                saude e bem-estar para sua familia.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                asChild
                className="text-base shadow-xl hover:shadow-2xl transition-all hover:scale-105 bg-accent hover:bg-accent/90"
              >
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Fale pelo WhatsApp
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-base bg-card hover:bg-card/80 shadow-lg hover:shadow-xl transition-all"
              >
                <a href="#orcamento">
                  <FileText className="w-5 h-5 mr-2" />
                  Orcamento Online
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              {features.map((feature, index) => (
                <div
                  key={feature.text}
                  className="flex items-center gap-2 text-sm bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md animate-scale-in"
                  style={{ animationDelay: `${(index + 3) * 100}ms` }}
                >
                  <feature.icon className="w-4 h-4 text-primary" />
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block animate-slide-in-right">
            <div className="relative w-full max-w-lg mx-auto -mt-50">
              <div className="bg-card rounded-3xl shadow-2xl p-8 animate-float">
                <div className="flex flex-col items-center text-center">
                  <Image
                    src="/logoAlmi.png"
                    alt={`${siteConfig.name} - Higienizacao Profissional`}
                    width={200}
                    height={200}
                    className="rounded-full shadow-xl mb-6"
                  />
                  <h2 className="text-2xl font-bold text-primary mb-2">
                    {siteConfig.name}
                  </h2>
                  <p className="text-muted-foreground font-medium">
                    {siteConfig.shortDescription}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Cuidamos do que e seu!
                  </p>

                  <div className="flex items-center gap-2 mt-4 text-sm bg-accent/10 px-4 py-2 rounded-full">
                    <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                    <span className="text-accent font-medium">
                      Atendimento regional com hora marcada.
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
