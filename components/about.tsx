"use client"

import { Shield, Award, Heart, Leaf, Users } from "lucide-react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const highlights = [
  {
    icon: Shield,
    title: "Produtos Certificados",
    description: "Trabalhamos com produtos biodegradáveis certificados pela ANVISA, com mais de 60 anos no mercado.",
  },
  {
    icon: Award,
    title: "Garantia de Qualidade",
    description: "Garantia em todos os serviços prestados, além de garantia na remoção de ácaros, bactérias e seres nocivos.",
  },
  {
    icon: Heart,
    title: "Cuidado com seu Bem",
    description: "Respeitamos o seu bem, sempre trabalhamos com cuidado e carinho para passar o melhor para você.",
  },
  {
    icon: Leaf,
    title: "Saúde e Bem-estar",
    description: "Levamos saúde e bem-estar para você e sua família, prevenindo alergias e problemas respiratórios.",
  },
]

const stats = [
  { value: 2019, label: "Desde", prefix: "", suffix: "" },
  { value: 2500, label: "Clientes Atendidos", prefix: "", suffix: "+" },
  { value: 100, label: "Satisfação", prefix: "", suffix: "%" },
  { value: 24, label: "Resposta Rápida", prefix: "", suffix: "h" },
]

function useCountUp(target: number, duration: number = 1500, start: boolean = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    const startValue = 0

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setCount(Math.floor(eased * (target - startValue) + startValue))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }, [target, duration, start])

  return count
}

function StatCard({ stat, animate }: { stat: typeof stats[0]; animate: boolean }) {
  const count = useCountUp(stat.value, 1800, animate)

  return (
    <Card className="bg-primary text-primary-foreground shadow-xl hover:scale-105 transition-transform">
      <CardContent className="p-6 text-center">
        <div className="text-3xl md:text-4xl font-bold mb-1">
          {stat.prefix}{animate ? count : 0}{stat.suffix}
        </div>
        <div className="text-sm opacity-90">{stat.label}</div>
      </CardContent>
    </Card>
  )
}

export function About() {
  const [animate, setAnimate] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="sobre" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        {/* Stats Bar */}
        <div ref={sectionRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} animate={animate} />
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-in-left">
            <div className="space-y-4">
              <span className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold shadow-lg">
                Sobre Nós
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-balance">
                A ALMI Limp tem foco em qualidade nos serviços de limpeza
              </h2>
              <p className="text-muted-foreground text-lg text-pretty">
                Atuamos em Barueri e região desde dezembro de 2019. Buscamos oferecer sempre o nosso 
                melhor para nossos clientes em serviços e atendimento, visando sempre entender e 
                atender as necessidades dos nossos clientes.
              </p>
              <p className="text-muted-foreground text-pretty">
                Trabalhamos com os melhores produtos do mercado, biodegradáveis, que possuem laudo 
                bactericida e são certificados pela ANVISA. Produtos com mais de 60 anos no mercado! 
                Tudo isso para levar saúde e bem-estar para você e sua família.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <Card 
                  key={index} 
                  className="bg-card border-border shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative animate-slide-in-right">
            {/* Team/Owner Section */}
            <Card className="bg-card shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                    alt="Equipe ALMI Limp"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                </div>
                <div className="p-8 -mt-20 relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo_edited-iWDEmB85Q5HMRKmHUGmQwF8fp2J9wl.avif"
                        alt="ALMI Limp"
                        width={80}
                        height={80}
                        className="rounded-full border-4 border-card shadow-xl"
                      />
                      <span className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                        <Users className="w-3 h-3 text-accent-foreground" />
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">ALMI Limp</h3>
                      <p className="text-muted-foreground">Fundada em Barueri - SP</p>
                    </div>
                  </div>
                  
                  <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                    &ldquo;Nosso compromisso é levar saúde e bem-estar para você e sua família, 
                    com produtos de qualidade e atendimento personalizado.&rdquo;
                  </blockquote>
                  
                  <div className="flex items-center gap-2 mt-6 text-sm bg-accent/10 px-4 py-2 rounded-full w-fit">
                    <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                    <span className="text-accent font-medium">Atendendo Barueri e toda Zona Oeste da Grande São Paulo</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
