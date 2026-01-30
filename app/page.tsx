import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ModelsSection } from "@/components/models-section"
import { InteriorsSection } from "@/components/interiors-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ProcessSection } from "@/components/process-section"
import { FinancingSection } from "@/components/financing-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsappButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <ModelsSection />
      <InteriorsSection />
      <BenefitsSection />
      <ProcessSection />
      <FinancingSection />
      <ContactSection />
      <AboutSection />
      <Footer />
      <WhatsappButton />
    </main>
  )
}
