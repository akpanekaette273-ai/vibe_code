import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { InitiativesSection } from "@/components/initiatives-section"
import { AboutSection } from "@/components/about-section"
import { NewsSection } from "@/components/news-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function GovernorLandingPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <section id="initiatives">
        <InitiativesSection />
      </section>
      <section id="about">
        <AboutSection />
      </section>
      <section id="news">
        <NewsSection />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
      <Footer />
    </main>
  )
}
