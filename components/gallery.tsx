"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react"

const beforeAfterImages = [
  {
    category: "Higienização de Estofados",
    before: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80",
    after: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    description: "Sofá completamente higienizado com remoção de manchas e ácaros",
  },
  {
    category: "Higienização Automotiva",
    before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    after: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    description: "Interior do veículo limpo e higienizado profissionalmente",
  },
  {
    category: "Impermeabilização",
    before: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80",
    after: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80",
    description: "Estofado impermeabilizado contra líquidos e manchas",
  },
  {
    category: "Higienização de Colchões",
    before: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    after: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80",
    description: "Colchão livre de ácaros e bactérias para noites tranquilas",
  },
]

export function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showVideo, setShowVideo] = useState(false)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % beforeAfterImages.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + beforeAfterImages.length) % beforeAfterImages.length)
  }

  return (
    <section id="galeria" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold mb-4 shadow-lg">
            Galeria de Resultados
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Veja a transformação dos nossos serviços
          </h2>
          <p className="text-muted-foreground text-lg text-pretty">
            Confira o antes e depois dos nossos trabalhos e veja a qualidade que entregamos.
          </p>
        </div>

        {/* Featured Before/After Slider */}
        <div className="relative max-w-4xl mx-auto mb-12">
          <Card className="overflow-hidden shadow-2xl">
            <CardContent className="p-0">
              <div className="relative">
                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  {beforeAfterImages[currentIndex].category}
                </div>
                
                {/* Images Grid */}
                <div className="grid md:grid-cols-2">
                  <div className="relative aspect-[4/3]">
                    <div className="absolute top-4 right-4 z-10 bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-xs font-bold">
                      ANTES
                    </div>
                    <Image
                      src={beforeAfterImages[currentIndex].before}
                      alt="Antes"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/3]">
                    <div className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold">
                      DEPOIS
                    </div>
                    <Image
                      src={beforeAfterImages[currentIndex].after}
                      alt="Depois"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                
                {/* Description */}
                <div className="p-6 bg-card">
                  <p className="text-center text-muted-foreground">
                    {beforeAfterImages[currentIndex].description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Arrows */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-sm shadow-lg hover:scale-110 transition-transform"
            onClick={prevSlide}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-sm shadow-lg hover:scale-110 transition-transform"
            onClick={nextSlide}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {beforeAfterImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex 
                    ? "bg-primary w-8" 
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {beforeAfterImages.map((item, index) => (
            <Card 
              key={index}
              className={`cursor-pointer overflow-hidden transition-all hover:shadow-xl hover:scale-105 ${
                index === currentIndex ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setCurrentIndex(index)}
            >
              <CardContent className="p-0">
                <div className="relative aspect-square">
                  <Image
                    src={item.after}
                    alt={item.category}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-card text-sm font-semibold">{item.category}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
          


        {/* Video Modal */}
        {showVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-4xl bg-card rounded-2xl overflow-hidden shadow-2xl">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 bg-card/90"
                onClick={() => setShowVideo(false)}
              >
                <X className="w-5 h-5" />
              </Button>
              <div className="aspect-video bg-muted flex items-center justify-center">
                <div className="text-center p-8">
                  <Play className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Vídeo demonstrativo do processo de higienização
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    (https://www.youtube.com/embed/ReXPixycR7s)
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
