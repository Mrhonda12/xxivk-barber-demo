import { useEffect } from 'react'
import { site } from '../../data/site'

/**
 * Lightweight document-head manager (no extra dependency).
 * Updates title, description, Open Graph tags and canonical per route.
 */
function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export default function SEO({ title, description, path = '' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${site.name}`
      : `${site.name} | ${site.tagline}`
    document.title = fullTitle
    upsertMeta('property', 'og:title', fullTitle)

    if (description) {
      upsertMeta('name', 'description', description)
      upsertMeta('property', 'og:description', description)
    }

    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = `https://www.xxivkbarber.com${path}`
  }, [title, description, path])

  return null
}
