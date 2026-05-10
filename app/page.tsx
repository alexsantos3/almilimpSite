import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Gallery } from "@/components/gallery"
import { HealthInfo } from "@/components/health-info"
import { About } from "@/components/about"
import { QuoteForm } from "@/components/quote-form"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <HealthInfo />
      <About />
      <QuoteForm />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
