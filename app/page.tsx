'use client'

import { useState, useCallback } from 'react'
import PaymentModal from '@/components/PaymentModal'
import Toast from '@/components/Toast'
import { PRODUCTS, formatINR, type Cart } from '@/lib/data'

export default function Home() {
  const [cart, setCart]               = useState<Cart>({})
  const [cartOpen, setCartOpen]       = useState(false)
  const [modalOpen, setModalOpen]     = useState(false)
  const [addedIds, setAddedIds]       = useState<Set<number>>(new Set())
  const [toast, setToast]             = useState({ message: '', visible: false })
  const toastTimer                    = useState<ReturnType<typeof setTimeout> | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast({ message: msg, visible: true })
    if (toastTimer[0]) clearTimeout(toastTimer[0])
    toastTimer[0] = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2500)
  }, [])

  const getTotal = () =>
    Object.entries(cart).reduce((sum, [id, qty]) => {
      const p = PRODUCTS.find(x => x.id === Number(id))
      return sum + (p ? p.price * qty : 0)
    }, 0)

  const itemCount = Object.values(cart).reduce((a, b) => a + b, 0)

  function addToCart(id: number) {
    const p = PRODUCTS.find(x => x.id === id)!
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
    showToast(`${p.emoji} ${p.name} added`)
    setAddedIds(prev => new Set(prev).add(id))
    setTimeout(() => setAddedIds(prev => { const s = new Set(prev); s.delete(id); return s }), 1500)
  }

  function changeQty(id: number, delta: number) {
    setCart(prev => {
      const next = { ...prev, [id]: (prev[id] || 0) + delta }
      if (next[id] <= 0) delete next[id]
      return next
    })
  }

  function removeFromCart(id: number) {
    setCart(prev => { const next = { ...prev }; delete next[id]; return next })
  }

  function handlePaymentConfirm() {
    setModalOpen(false)
    setCart({})
    showToast('🎉 Order placed successfully!')
  }

  const total = getTotal()

  return (
    <>
      {/* ── HEADER ── */}
      <header style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1.2rem 2.5rem', borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0,
        background: 'rgba(13,13,13,0.92)', backdropFilter: 'blur(12px)', zIndex: 100,
      }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 900 }}>
          Shop<span style={{ color: 'var(--accent)' }}>Flow</span>
        </div>
        <button
          onClick={() => setCartOpen(true)}
          style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            color: 'var(--text)', padding: '0.55rem 1.2rem', borderRadius: 50,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}
        >
          🛒 Cart
          <span style={{
            background: 'var(--accent)', color: '#000', fontSize: '0.72rem',
            fontWeight: 700, borderRadius: 50, padding: '1px 7px', minWidth: 20, textAlign: 'center',
          }}>
            {itemCount}
          </span>
        </button>
      </header>

      {/* ── HERO ── */}
      <section style={{
        textAlign: 'center', padding: '5rem 2rem 4rem', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: 600, height: 300,
          background: 'radial-gradient(ellipse, rgba(74,222,128,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 900,
          lineHeight: 1.1, marginBottom: '1rem',
        }}>
          Shop Smart,<br />Pay with <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>Google Pay</em>
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto' }}>
          Scan QR at checkout — amount auto-filled, just enter your PIN.
        </p>
      </section>

      {/* ── PRODUCTS ── */}
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 700, padding: '0 2.5rem 1.5rem' }}>
        Featured Products
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem', padding: '0 2.5rem 4rem',
      }}>
        {PRODUCTS.map(p => (
          <div
            key={p.id}
            style={{
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: 16, overflow: 'hidden',
              transition: 'transform 0.25s, border-color 0.25s, box-shadow 0.25s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLDivElement
              el.style.transform = 'translateY(-4px)'
              el.style.borderColor = 'var(--accent)'
              el.style.boxShadow = '0 0 30px var(--accent-glow)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLDivElement
              el.style.transform = ''
              el.style.borderColor = 'var(--border)'
              el.style.boxShadow = ''
            }}
          >
            <div style={{
              width: '100%', aspectRatio: '4/3', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontSize: '4rem', background: 'var(--surface)',
            }}>
              {p.emoji}
            </div>
            <div style={{ padding: '1.2rem' }}>
              <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.3rem' }}>{p.name}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '1rem', lineHeight: 1.5 }}>{p.desc}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {formatINR(p.price)}
                </div>
                <button
                  onClick={() => addToCart(p.id)}
                  style={{
                    background: addedIds.has(p.id) ? 'var(--accent)' : 'var(--accent-dim)',
                    border: '1px solid var(--accent)',
                    color: addedIds.has(p.id) ? '#000' : 'var(--accent)',
                    padding: '0.45rem 1rem', borderRadius: 50,
                    cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.85rem', fontWeight: 500, transition: 'all 0.2s',
                  }}
                >
                  {addedIds.has(p.id) ? '✓ Added' : '+ Add'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── CART OVERLAY ── */}
      {cartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 200, backdropFilter: 'blur(4px)' }}
        />
      )}

      {/* ── CART PANEL ── */}
      <div style={{
        position: 'fixed', top: 0,
        right: cartOpen ? 0 : -480,
        width: 'min(480px, 100vw)', height: '100vh',
        background: 'var(--surface)', borderLeft: '1px solid var(--border)',
        zIndex: 201, display: 'flex', flexDirection: 'column',
        transition: 'right 0.35s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 1.8rem', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem' }}>Your Cart</h2>
          <button
            onClick={() => setCartOpen(false)}
            style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--text)', width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >✕</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.8rem' }}>
          {itemCount === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--muted)', padding: '3rem 1rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛍️</div>
              <p>Your cart is empty.<br />Add some products!</p>
            </div>
          ) : (
            Object.entries(cart).map(([id, qty]) => {
              const p = PRODUCTS.find(x => x.id === Number(id))!
              return (
                <div key={id} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid var(--border)', animation: 'slideIn 0.25s ease' }}>
                  <div style={{ fontSize: '2.2rem', background: 'var(--card)', borderRadius: 10, width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {p.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.2rem' }}>{p.name}</div>
                    <div style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>{formatINR(p.price * qty)}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button onClick={() => changeQty(Number(id), -1)} style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text)', width: 28, height: 28, borderRadius: 6, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                    <span style={{ fontSize: '0.95rem', fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{qty}</span>
                    <button onClick={() => changeQty(Number(id), 1)} style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text)', width: 28, height: 28, borderRadius: 6, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                  </div>
                  <button onClick={() => removeFromCart(Number(id))} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '1rem', padding: 4 }}>🗑</button>
                </div>
              )
            })
          )}
        </div>

        <div style={{ padding: '1.5rem 1.8rem', borderTop: '1px solid var(--border)' }}>
          {itemCount > 0 && (
            <div style={{ marginBottom: '1.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '0.4rem' }}>
                <span>Subtotal</span><span>{formatINR(total)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '0.4rem' }}>
                <span>Shipping</span><span>Free</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', paddingTop: '0.6rem', borderTop: '1px solid var(--border)', marginTop: '0.4rem' }}>
                <span>Total</span><span style={{ color: 'var(--accent)' }}>{formatINR(total)}</span>
              </div>
            </div>
          )}
          <button
            disabled={itemCount === 0}
            onClick={() => { setCartOpen(false); setModalOpen(true) }}
            style={{
              width: '100%', background: '#000', border: 'none', borderRadius: 12,
              height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 10, fontSize: '1rem', fontWeight: 600, color: '#fff',
              fontFamily: "'DM Sans', sans-serif", cursor: itemCount === 0 ? 'not-allowed' : 'pointer',
              opacity: itemCount === 0 ? 0.4 : 1,
              boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
            }}
          >
            <span>Pay with</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: '1.1rem', fontWeight: 700 }}>
              <span style={{ color: '#4285F4' }}>G</span>
              <span style={{ color: '#EA4335' }}>o</span>
              <span style={{ color: '#FBBC05' }}>o</span>
              <span style={{ color: '#34A853' }}>g</span>
              <span style={{ color: '#EA4335' }}>l</span>
              <span style={{ color: '#FBBC05' }}>e</span>
              &nbsp;
              <span style={{ color: '#fff' }}>Pay</span>
            </span>
          </button>
          <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--muted)', marginTop: '0.6rem' }}>
            UPI · Powered by Google Pay
          </p>
        </div>
      </div>

      {/* ── PAYMENT MODAL ── */}
      <PaymentModal
        open={modalOpen}
        initialAmount={total}
        onClose={() => setModalOpen(false)}
        onConfirm={handlePaymentConfirm}
        showToast={showToast}
      />

      {/* ── TOAST ── */}
      <Toast message={toast.message} visible={toast.visible} />
    </>
  )
}
