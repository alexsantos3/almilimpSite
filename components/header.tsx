"use client"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { createWhatsAppLink, siteConfig } from "@/lib/site-config"
import { FileText, Menu, Phone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

const WHATSAPP_LINK = createWhatsAppLink("Ola! Gostaria de solicitar um orcamento.")

const navLinks = [
  { href: "#servicos", label: "Servicos" },
  { href: "#galeria", label: "Galeria de Fotos" },
  { href: "#sobre", label: "Sobre Nos" },
  { href: "#contato", label: "Contato" },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-card/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo_edited-iWDEmB85Q5HMRKmHUGmQwF8fp2J9wl.avif"
              alt={siteConfig.name}
              width={50}
              height={50}
              className="rounded-full shadow-lg"
            />
            <div className="hidden sm:block">
              <span className="font-bold text-lg block leading-tight">
                {siteConfig.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {siteConfig.shortDescription}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <Button asChild size="sm" className="flex md:hidden bg-primary hover:bg-primary/90 shadow-lg transition-all text-xs px-3">
              <a href="#orcamento">
                <FileText className="w-3.5 h-3.5 mr-1.5" />
                Orcamento
              </a>
            </Button>
            <Button asChild className="hidden md:flex bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all animate-pulse-slow">
              <a href="#orcamento">
                <FileText className="w-4 h-4 mr-2" />
                Orcamento Online
              </a>
            </Button>
            <Button asChild className="hidden sm:flex bg-accent hover:bg-accent/90 shadow-lg hover:shadow-xl transition-all">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <Phone className="w-4 h-4 mr-2" />
                WhatsApp
              </a>
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="outline" size="icon" className="bg-card/80 backdrop-blur-sm">
                  <Menu className="w-5 h-5" />
                  <span className="sr-only">Abrir menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-card">
                <SheetTitle className="sr-only">Menu de navegacao</SheetTitle>
                <SheetDescription className="sr-only">
                  Navegue pelas secoes do site {siteConfig.name}
                </SheetDescription>

                <div className="flex flex-col gap-6 mt-8">
                  <div className="flex items-center gap-3 pb-6 border-b border-border justify-center">
                    <Image
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo_edited-iWDEmB85Q5HMRKmHUGmQwF8fp2J9wl.avif"
                      alt={siteConfig.name}
                      width={50}
                      height={50}
                      className="rounded-full"
                    />
                    <div className="text-center">
                      <span className="font-bold block">{siteConfig.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {siteConfig.shortDescription}
                      </span>
                    </div>
                  </div>

                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2 text-center w-full"
                    >
                      {link.label}
                    </Link>
                  ))}

                  <Button asChild className="mt-5 bg-primary hover:bg-primary/90 w-[80%] max-w-[240px] mx-auto flex">
                    <a href="#orcamento">
                      <FileText className="w-3 h-4 mr-3" />
                      Orcamento Online
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white w-[80%] max-w-[240px] mx-auto mt-3 flex">
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                      <Phone className="w-4 h-4 mr-2" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
