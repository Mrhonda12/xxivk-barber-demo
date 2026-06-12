import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import ProductCard from '../ui/ProductCard.jsx'
import Reveal from '../ui/Reveal.jsx'
import { featuredProducts } from '../../data/products'
import './FeaturedProducts.css'

export default function FeaturedProducts() {
  return (
    <section className="section bg-alt">
      <div className="container">
        <div className="fprod__head">
          <SectionHeading
            align="left"
            eyebrow="The XXIVk Shop"
            title="Take The Studio"
            titleGold="Home"
          />
          <Link to="/shop" className="btn btn--ghost fprod__head-link">
            Shop All Products <ArrowRight size={16} />
          </Link>
        </div>

        <div className="fprod__grid">
          {featuredProducts.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
