"use client"

import { AlertTriangle, Droplets, Bug, Wind, ShieldAlert, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const symptoms = [
  "Coceira no nariz",
  "Alergia nos olhos",
  "Tosse e espirros",
  "Nariz entupido e escorrendo",
  "Coceira na pele ou vermelhidão",
]

const dirtyVsClean = {
  dirty: [
    "Ácaros",
    "Bactérias",
    "Fungos e bactérias",
    "Mau odor",
    "Manchas",
    "Nocivo a saúde",
  ],
  clean: [
    "Higienização",
    "Livre de ácaros",
    "Vírus e bactérias",
    "Odor agradável",
    "Saúde preservada",
  ],
}

const facts = [
  {
    icon: Bug,
    title: "Ácaros Invisíveis",
    description: "Seu colchão pode conter milhões de ácaros que se alimentam de pele morta e se proliferam constantemente.",
  },
  {
    icon: Wind,
    title: "Problemas Respiratórios",
    description: "Ácaros são responsáveis por alergias como rinite, sinusite, asma e diversos problemas respiratórios.",
  },
  {
    icon: Droplets,
    title: "Recomendação",
    description: "Recomendamos higienização a cada 6 meses para prevenir a proliferação de seres nocivos à saúde.",
  },
]

export function HealthInfo() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=80"
          alt="Colchão"
          fill
          className="object-cover opacity-10"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Alert Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 animate-slide-up">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-full text-sm font-semibold mb-4 shadow-lg">
            <ShieldAlert className="w-4 h-4" />
            Problemas respiratórios? Pode ser culpa dos seus estofados!
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-in-left">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">
                Entenda a Importância da Higienização de Estofados
              </h2>
              <p className="text-muted-foreground text-lg text-pretty">
                A higienização profunda da ALMI Limp é um processo profissional que remove sujeiras, 
                bactérias, ácaros, fungos e vírus desde a espuma até a superfície do estofado. 
                O processo utiliza produtos bactericidas e fungicidas certificados pela ANVISA.
              </p>
            </div>

            {/* Dirty vs Clean Comparison */}
            <Card className="bg-card shadow-xl overflow-hidden">
              <CardContent className="p-0">
                <div className="grid grid-cols-2">
                  {/* Dirty Side */}
                  <div className="bg-destructive/10 p-6 border-r border-border">
                    <h3 className="font-bold text-destructive mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" />
                      Sujo:
                    </h3>
                    <ul className="space-y-2">
                      {dirtyVsClean.dirty.map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <span className="w-1.5 h-1.5 bg-destructive rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Clean Side */}
                  <div className="bg-accent/10 p-6">
                    <h3 className="font-bold text-accent mb-4 flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Limpo:
                    </h3>
                    <ul className="space-y-2">
                      {dirtyVsClean.clean.map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Symptoms Card */}
            <Card className="bg-card border-destructive/20 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-6 h-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Sintomas causados por ácaros:</h3>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {symptoms.map((symptom, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-destructive rounded-full" />
                          {symptom}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4 animate-slide-in-right">
            {/* Info Image */}
            <Card className="overflow-hidden shadow-xl">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80"
                  alt="Colchão limpo"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-xl font-bold mb-2">Sabe porque é importante higienizar seu colchão?</h3>
                  <p className="text-sm text-muted-foreground">
                    Passamos grande parte do nosso tempo no colchão e muitas vezes não sabemos o motivo de nossas crises alérgicas.
                  </p>
                </div>
              </div>
            </Card>

            {/* Facts Cards */}
            {facts.map((fact, index) => (
              <Card 
                key={index} 
                className="bg-card border-border shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <fact.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{fact.title}</h3>
                      <p className="text-sm text-muted-foreground">{fact.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
