import SEO from '../components/ui/SEO.jsx'
import Hero from '../components/home/Hero.jsx'
import FeaturedServices from '../components/home/FeaturedServices.jsx'
import WhyChooseUs from '../components/home/WhyChooseUs.jsx'
import Reviews from '../components/home/Reviews.jsx'
import FeaturedProducts from '../components/home/FeaturedProducts.jsx'
import CtaBanner from '../components/home/CtaBanner.jsx'
import InstagramFeed from '../components/home/InstagramFeed.jsx'
import LocationMap from '../components/home/LocationMap.jsx'

export default function Home() {
  return (
    <>
      <SEO
        title="Premium Barber & Beauty Studio in Oxnard"
        description="XXIVk Barber & Beauty Studio — the gold standard in grooming. Haircuts, beard trims, hot towel shaves, balayage & color in Oxnard, CA. Book online today."
        path="/"
      />
      <Hero />
      <FeaturedServices />
      <WhyChooseUs />
      <Reviews />
      <FeaturedProducts />
      <CtaBanner />
      <InstagramFeed />
      <LocationMap />
    </>
  )
}
