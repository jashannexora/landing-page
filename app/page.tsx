import { Header } from "@/components/header"
import { CarouselHero } from "@/components/carousel-hero"
import { CTAButtons } from "@/components/cta-buttons"
import { Features } from "@/components/features"
import { Sports } from "@/components/sports"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <CarouselHero />
      <CTAButtons />
      <Features />
      <Sports />
      <Footer />
    </main>
  )
}
