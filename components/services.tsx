"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Sofa, Bed, Car, Leaf, Armchair, Droplets, SprayCan, Footprints, Sparkles } from "lucide-react"
import Image from "next/image"
import { createWhatsAppLink } from "@/lib/site-config"

const services = [
  {
    icon: Sofa,
    title: "Higienização de Sofás",
    description: "Utilizamos os melhores produtos do mercado para seu conforto e segurança. Métodos profissionais e técnico qualificado.",
    whatsappMessage: "Olá! Gostaria de um orçamento para higienização de sofá.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
  },
  {
    icon: Bed,
    title: "Higienização de Colchões",
    description: "Seu colchão pode conter milhões de ácaros e agentes nocivos a sua saúde. Volte a ter noites tranquilas de sono!",
    whatsappMessage: "Olá! Gostaria de um orçamento para higienização de colchão.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=80",
  },
  {
    icon: Car,
    title: "Higienização Automotiva",
    description: "Limpeza e higienização de estofados automotivos. Pacotes para estofados, teto e carpete completo.",
    whatsappMessage: "Olá! Gostaria de um orçamento para higienização automotiva.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80",
  },
  {
    icon: Armchair,
    title: "Higienização de Cadeiras",
    description: "Mantenha seu ambiente de jantar mais saudável e limpo. A higienização profunda remove agentes nocivos.",
    whatsappMessage: "Olá! Gostaria de um orçamento para higienização de cadeiras.",
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80",
  },
  {
    icon: Droplets,
    title: "Impermeabilização",
    description: "Proteja seu sofá contra líquidos e acidentes inesperados, aumentando sua vida útil e estética.",
    whatsappMessage: "Olá! Gostaria de um orçamento para impermeabilização.",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80",
  },
  {
    icon: SprayCan,
    title: "Hidratação em Couro",
    description: "Estofados de couro também precisam de cuidados. O couro pode ressecar com o tempo, diminuindo sua vida útil.",
    whatsappMessage: "Olá! Gostaria de um orçamento para hidratação em couro.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
  },
  {
    icon: Footprints,
    title: "Limpeza de Pisos",
    description: "Nada melhor do que um piso bem apresentável. Podemos te ajudar a manter seu piso sempre limpo!",
    whatsappMessage: "Olá! Gostaria de um orçamento para limpeza de pisos.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80",
  },
  {
    icon: Leaf,
    title: "Jardinagem",
    description: "Limpeza e manutenção de jardins. Mantenha seu jardim bem aparado e apresentável.",
    whatsappMessage: "Olá! Gostaria de um orçamento para jardinagem.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80",
  },
  {
    icon: Sparkles,
    title: "Sanitização de Ambientes",
    description: "Sanitização com produtos a base de quaternário de amônio, eficaz contra vírus e bactérias.",
    whatsappMessage: "Olá! Gostaria de um orçamento para sanitização de ambientes.",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&q=80",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold mb-4 shadow-lg">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Soluções completas para sua casa e veículo
          </h2>
          <p className="text-muted-foreground text-lg text-pretty">
            Oferecemos uma variedade de serviços profissionais de higienização e limpeza, 
            sempre utilizando os melhores produtos do mercado.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="group bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden hover:shadow-xl hover:-translate-y-1 animate-scale-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                  <service.icon className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="default" size="sm" asChild className="w-full bg-accent hover:bg-accent/90 shadow-md hover:shadow-lg transition-all">
                  <a 
                    href={createWhatsAppLink(service.whatsappMessage)}
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Solicitar Orçamento
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
