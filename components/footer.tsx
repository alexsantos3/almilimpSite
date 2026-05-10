import Link from "next/link"
import Image from "next/image"
import { MapPin, Clock, Phone } from "lucide-react"
import { siteConfig } from "@/lib/site-config"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo_edited-iWDEmB85Q5HMRKmHUGmQwF8fp2J9wl.avif"
                alt="ALMI Limp"
                width={60}
                height={60}
                className="rounded-full shadow-lg"
              />
              <div>
                <h3 className="font-bold text-lg">ALMI Limp</h3>
                <p className="text-sm text-muted-foreground">Limpeza de Estofados</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Cuidamos do que é seu! Levando saúde e bem-estar para sua família desde 2019.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4">Navegação</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#servicos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Serviços
              </Link>
              <Link href="#galeria" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Galeria de Fotos
              </Link>
              <Link href="#sobre" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Sobre Nós
              </Link>
              <Link href="#orcamento" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Orçamento Online
              </Link>
              <Link href="#contato" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contato
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <Phone className="w-4 h-4 text-primary mt-0.5" />
                <span className="text-muted-foreground">{siteConfig.whatsapp.display}</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Clock className="w-4 h-4 text-primary mt-0.5" />
                <span className="text-muted-foreground">Seg a Sáb: 08:00 - 18:00</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span className="text-muted-foreground">
                  {siteConfig.address.display}
                </span>
              </div>
            </div>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="font-semibold mb-4">Área de Atendimento</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Atendemos toda a Zona Oeste da grande São Paulo:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Barueri</li>
              <li>Cotia</li>
              <li>Osasco</li>
              <li>Carapicuíba</li>
              <li>E região</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {currentYear} ALMI Limp. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted-foreground">
            Atendimento em domicílio com hora marcada!
          </p>
        </div>
      </div>
    </footer>
  )
}
