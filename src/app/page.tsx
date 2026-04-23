import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroVideo } from '@/components/home/HeroVideo'
import { AboutSection } from '@/components/home/AboutSection'
import { ConfiguratorTeaser } from '@/components/home/ConfiguratorTeaser'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { ProcessSection } from '@/components/home/ProcessSection'
import { BookingTeaser } from '@/components/home/BookingTeaser'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroVideo />
        <AboutSection />
        <FeaturedProducts />
        <ConfiguratorTeaser />
        <ProcessSection />
        <BookingTeaser />
      </main>
      <Footer />
    </>
  )
}
