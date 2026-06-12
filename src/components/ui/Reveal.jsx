import { motion } from 'framer-motion'

/**
 * Scroll-into-view reveal wrapper. Animates once when ~20% visible.
 * Usage: <Reveal delay={0.1}>...</Reveal>  |  <Reveal as="li">...</Reveal>
 */
const EASE = [0.22, 1, 0.36, 1]

export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 28,
  className,
  amount = 0.2,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
