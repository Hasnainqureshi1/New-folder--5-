import { HeroSection } from "@/components/hero-section"
import { TrustStrip } from "@/components/trust-strip"
import { DeveloperLogos } from "@/components/developer-logos"
import { IntroSection } from "@/components/intro-section"
import { WhyUaeSection } from "@/components/why-uae-section"
import { ProcessSection } from "@/components/process-section"
import { BenefitsSection } from "@/components/benefits-section"
import { AreasSection } from "@/components/areas-section"
import { RoiSection } from "@/components/roi-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { AboutSection } from "@/components/about-section"
import { InstagramSection } from "@/components/instagram-section"
import { LeadCaptureSection } from "@/components/lead-capture-section"
import { FinalCtaSection } from "@/components/final-cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <TrustStrip />
      <DeveloperLogos />
      <IntroSection />
      <WhyUaeSection />
      <ProcessSection />
      <BenefitsSection />
      <AreasSection />
      <RoiSection />
      <TestimonialsSection />
      <AboutSection />
      <InstagramSection />
      <LeadCaptureSection />
      <FinalCtaSection />
      <Footer />
    </main>
  )
}
