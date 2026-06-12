import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import './CartDrawer.css'

const money = (n) => `$${n.toFixed(2)}`
const FREE_SHIP = 50

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, setQty, subtotal } = useCart()
  const [notice, setNotice] = useState(false)

  const remaining = Math.max(0, FREE_SHIP - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIP) * 100)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="drawer__overlay"
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="drawer__head">
              <h3>
                <ShoppingBag size={20} /> Your Cart
              </h3>
              <button onClick={closeCart} aria-label="Close cart" className="drawer__close">
                <X size={22} />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="drawer__empty">
                <div className="drawer__empty-icon">
                  <ShoppingBag size={34} />
                </div>
                <p>Your cart is empty.</p>
                <span>Add a little gold to your routine.</span>
                <Link to="/shop" className="btn btn--gold" onClick={closeCart}>
                  Shop Products
                </Link>
              </div>
            ) : (
              <>
                {/* Free shipping meter */}
                <div className="drawer__ship">
                  <div className="drawer__ship-top">
                    <Truck size={15} />
                    {remaining > 0 ? (
                      <span>
                        You&apos;re <strong>{money(remaining)}</strong> away from
                        free shipping
                      </span>
                    ) : (
                      <span>You&apos;ve unlocked free shipping! 🎉</span>
                    )}
                  </div>
                  <div className="drawer__ship-bar">
                    <span style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <div className="drawer__items">
                  {items.map((item) => (
                    <div className="drawer-item" key={item.lineId}>
                      <div
                        className="drawer-item__thumb"
                        style={{ '--accent': item.accent || '#d4af37' }}
                      >
                        XXIV<i>k</i>
                      </div>
                      <div className="drawer-item__body">
                        <div className="drawer-item__top">
                          <h4>{item.name}</h4>
                          <button
                            onClick={() => removeItem(item.lineId)}
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        {item.variant && (
                          <span className="drawer-item__variant">
                            ${item.variant} value
                          </span>
                        )}
                        <div className="drawer-item__bottom">
                          <div className="qty">
                            <button
                              onClick={() => setQty(item.lineId, item.qty - 1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>
                            <span>{item.qty}</span>
                            <button
                              onClick={() => setQty(item.lineId, item.qty + 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="drawer-item__price">
                            {money(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <footer className="drawer__foot">
                  <div className="drawer__subtotal">
                    <span>Subtotal</span>
                    <span className="gold-text">{money(subtotal)}</span>
                  </div>
                  <p className="drawer__note">
                    Shipping &amp; taxes calculated at checkout.
                  </p>

                  {notice && (
                    <div className="drawer__alert">
                      <ShieldCheck size={16} /> Secure online checkout is launching
                      soon — your cart is saved.
                    </div>
                  )}

                  <button
                    className="btn btn--gold btn--block btn--lg"
                    onClick={() => setNotice(true)}
                  >
                    Checkout <ArrowRight size={17} />
                  </button>
                  <button className="drawer__continue" onClick={closeCart}>
                    Continue shopping
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
