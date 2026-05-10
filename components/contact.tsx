"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { createWhatsAppLink, siteConfig } from "@/lib/site-config";
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";

const WHATSAPP_LINK = createWhatsAppLink(
  "Ola! Gostaria de mais informacoes sobre os servicos.",
);

const contactInfo = [
  {
    icon: Phone,
    label: "WhatsApp",
    value: siteConfig.whatsapp.display,
    href: WHATSAPP_LINK,
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Seg a Sab: 08:00 - 18:00",
    href: null,
    color: "bg-chart-4/20 text-chart-4",
  },
  {
    icon: MapPin,
    label: "Endereco",
    value: siteConfig.address.display,
    href: siteConfig.address.mapsUrl,
    color: "bg-destructive/10 text-destructive",
  },
];

export function Contact() {
  return (
    <section id="contato" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
          alt="Ambiente comercial limpo"
          fill
          className="object-cover opacity-10"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 animate-slide-up">
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold mb-4 shadow-lg">
            Contato
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Entre em contato conosco
          </h2>
          <p className="text-muted-foreground text-lg text-pretty">
            Tire suas duvidas ou solicite um orcamento. Atendemos com hora
            marcada e orientacao personalizada.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <Card
              key={info.label}
              className="bg-card border-border shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div
                  className={`w-14 h-14 rounded-2xl ${info.color} flex items-center justify-center mx-auto mb-4`}
                >
                  <info.icon className="w-7 h-7" />
                </div>
                <h3 className="font-semibold mb-2">{info.label}</h3>
                {info.href ? (
                  <a
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground">{info.value}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-primary text-primary-foreground max-w-3xl mx-auto shadow-2xl overflow-hidden">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2">
              <div className="p-8 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-4">
                  Pronto para ter um ambiente mais saudavel?
                </h3>
                <p className="opacity-90 mb-6">
                  Entre em contato pelo WhatsApp e solicite seu orcamento sem
                  compromisso.
                </p>
                <Button
                  size="lg"
                  asChild
                  className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg"
                >
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Chamar no WhatsApp
                  </a>
                </Button>
              </div>

              <div className="relative hidden md:block">
                <Image
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"
                  alt="Atendimento"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col items-center mt-12">
          <p className="text-muted-foreground mb-4">
            Conheca nossas redes sociais:
          </p>
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-card flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all border border-border"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-primary" />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-card flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all border border-border"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6 text-primary" />
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all"
              aria-label="WhatsApp"
            >
              <Image
                src="/wppLogo.png"
                alt="WhatsApp"
                width={48}
                height={48}
                className="w-12 h-12"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
