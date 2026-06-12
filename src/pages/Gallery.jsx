import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import SEO from '../components/ui/SEO.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import BeforeAfter from '../components/ui/BeforeAfter.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import CtaBanner from '../components/home/CtaBanner.jsx'
import { galleryFilters, galleryItems, transformations } from '../data/gallery'
import './Gallery.css'

const ratioFor = (size) =>
  size === 'tall' ? '3 / 4' : size === 'wide' ? '4 / 3' : '1 / 1'

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)

  const items =
    filter === 'all'
      ? galleryItems
      : galleryItems.filter((i) => i.category === filter)

  return (
    <>
      <SEO
        title="Gallery"
        description="See the work: fades, beard sculpts, color transformations and before/after results from XXIVk Barber & Beauty Studio in Oxnard, CA."
        path="/gallery"
      />
      <PageHero
        eyebrow="Our Work"
        title="The"
        titleGold="Gallery"
        subtitle="Real cuts, real color, real transformations — straight from our chairs."
        image="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Transformations */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Drag To Reveal"
            title="Before &amp;"
            titleGold="After"
            subtitle="Slide the handle to see the XXIVk difference."
          />
          <div className="gallery-ba">
            {transformations.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.1}>
                <BeforeAfter before={t.before} after={t.after} label={t.label} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable grid */}
      <section className="section bg-alt">
        <div className="container">
          <SectionHeading eyebrow="Showcase" title="Fresh From" titleGold="The Chair" />

          <div className="gallery-filters">
            {galleryFilters.map((f) => (
              <button
                key={f.id}
                className={`gallery-filter ${filter === f.id ? 'is-on' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {items.map((item, i) => (
              <Reveal
                as="button"
                key={item.id}
                className="gallery-item"
                delay={(i % 4) * 0.06}
                amount={0.05}
                onClick={() => setActive(item)}
              >
                <SmartImage
                  src={item.src}
                  label={item.label}
                  ratio={ratioFor(item.size)}
                />
                <span className="gallery-item__overlay">
                  <ZoomIn size={22} />
                  <span>{item.label}</span>
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button className="lightbox__close" aria-label="Close">
              <X size={26} />
            </button>
            <motion.div
              className="lightbox__inner"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={active.src} alt={active.label} />
              <span className="lightbox__label">{active.label}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBanner />
    </>
  )
}
