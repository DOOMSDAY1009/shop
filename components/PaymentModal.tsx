'use client'

import { useState, useEffect } from 'react'
import QRCodeDisplay from './QRCodeDisplay'
import { buildUPILink, formatINR, UPI_ID } from '@/lib/data'

interface PaymentModalProps {
  open: boolean
  initialAmount: number
  onClose: () => void
  onConfirm: () => void
  showToast: (msg: string) => void
}

export default function PaymentModal({
  open, initialAmount, onClose, onConfirm, showToast
}: PaymentModalProps) {
  const [amount, setAmount]     = useState(initialAmount)
  const [qrValue, setQrValue]   = useState('')
  const [success, setSuccess]   = useState(false)
  const [orderId, setOrderId]   = useState('')

  useEffect(() => {
    if (open) {
      setAmount(initialAmount)
      setQrValue(buildUPILink(initialAmount))
      setSuccess(false)
    }
  }, [open, initialAmount])

  function regenQR() {
    if (!amount || amount <= 0) { showToast('⚠️ Enter a valid amount'); return }
    setQrValue(buildUPILink(amount))
    showToast(`✅ QR updated for ${formatINR(amount)}`)
  }

  function handleConfirm() {
    const id = 'ORD-' + Date.now().toString(36).toUpperCase()
    setOrderId(id)
    setSuccess(true)
  }

  function handleDone() {
    setSuccess(false)
    onConfirm()
  }

  function copyUPI() {
    navigator.clipboard.writeText(UPI_ID).then(() => showToast('✅ UPI ID copied!'))
  }

  if (!open) return null

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
        zIndex: 300, display: 'flex', alignItems: 'center',
        justifyContent: 'center', padding: '1rem',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--card)', border: '1px solid var(--border)',
          borderRadius: 20, padding: '2rem 2rem 1.8rem',
          maxWidth: 390, width: '100%', textAlign: 'center',
          animation: 'popIn 0.35s cubic-bezier(0.34,1.56,0.64,1)',
          position: 'relative',
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '1rem', right: '1rem',
            background: 'none', border: '1px solid var(--border)',
            color: 'var(--muted)', width: 30, height: 30,
            borderRadius: '50%', cursor: 'pointer', fontSize: '0.9rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >✕</button>

        {!success ? (
          <>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', marginBottom: '0.3rem' }}>
              Scan &amp; Pay
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Edit amount if needed, then scan — pre-filled in UPI app
            </p>

            {/* Dynamic amount input */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: 'var(--surface)', border: '1.5px solid var(--border)',
              borderRadius: 12, padding: '0.4rem 0.7rem 0.4rem 1rem',
              marginBottom: '1rem',
            }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: 'var(--accent)', fontWeight: 700 }}>₹</span>
              <input
                type="number"
                value={amount || ''}
                min={1}
                onChange={e => setAmount(parseFloat(e.target.value) || 0)}
                placeholder="0"
                style={{
                  flex: 1, background: 'none', border: 'none', outline: 'none',
                  fontFamily: "'Playfair Display', serif", fontSize: '1.5rem',
                  fontWeight: 700, color: 'var(--text)', width: '100%', minWidth: 0,
                }}
              />
              <button
                onClick={regenQR}
                style={{
                  background: 'var(--accent-dim)', border: '1px solid var(--accent)',
                  color: 'var(--accent)', borderRadius: 8, padding: '0.4rem 0.8rem',
                  cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
                  fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap', flexShrink: 0,
                }}
              >↻ Update QR</button>
            </div>

            {/* Auto-fill tag */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              background: 'rgba(74,222,128,0.15)', border: '1px solid var(--accent)',
              color: 'var(--accent)', fontSize: '0.75rem', fontWeight: 600,
              borderRadius: 50, padding: '0.25rem 0.75rem', marginBottom: '1rem',
            }}>
              <span style={{
                width: 7, height: 7, background: 'var(--accent)', borderRadius: '50%',
                animation: 'pulse 1.4s infinite', display: 'inline-block',
              }} />
              Amount auto-filled in UPI app
            </div>

            {/* QR frame */}
            <div style={{
              background: '#fff', borderRadius: 16, padding: 14,
              display: 'inline-block', marginBottom: '1rem',
              boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
            }}>
              {qrValue && <QRCodeDisplay value={qrValue} />}
            </div>

            {/* UPI ID */}
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '0.5rem 1rem', fontFamily: 'monospace',
              fontSize: '0.9rem', color: 'var(--accent)', marginBottom: '1.2rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            }}>
              {UPI_ID}
              <button onClick={copyUPI} title="Copy UPI ID" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--muted)' }}>
                📋
              </button>
            </div>

            {/* Steps */}
            <div style={{
              textAlign: 'left', background: 'var(--surface)', borderRadius: 10,
              padding: '0.9rem 1.1rem', marginBottom: '1.3rem',
            }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 2 }}>
                <span style={{ color: 'var(--text)', fontWeight: 500 }}>1.</span> Open Google Pay / PhonePe / any UPI app<br />
                <span style={{ color: 'var(--text)', fontWeight: 500 }}>2.</span> Tap <strong style={{ color: 'var(--text)' }}>Scan QR</strong> and point your camera<br />
                <span style={{ color: 'var(--text)', fontWeight: 500 }}>3.</span> Amount <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{formatINR(amount)}</span> fills automatically ✓<br />
                <span style={{ color: 'var(--text)', fontWeight: 500 }}>4.</span> Enter your <strong style={{ color: 'var(--text)' }}>UPI PIN</strong> — done!
              </p>
            </div>

            <button
              onClick={handleConfirm}
              style={{
                width: '100%', background: 'var(--accent)', border: 'none',
                color: '#000', padding: '0.85rem', borderRadius: 12,
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700, fontSize: '1rem',
              }}
            >
              ✅ I&apos;ve Paid — Confirm Order
            </button>
          </>
        ) : (
          <>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              Order Confirmed!
            </h2>
            <p style={{ color: 'var(--muted)', marginBottom: '1.2rem', fontSize: '0.9rem', lineHeight: 1.6 }}>
              Thank you! Your order has been placed successfully.<br />We&apos;ll ship it soon.
            </p>
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8,
              padding: '0.55rem 1rem', fontFamily: 'monospace', fontSize: '0.85rem',
              color: 'var(--accent)', marginBottom: '1.4rem',
            }}>
              Order ID: {orderId}
            </div>
            <button
              onClick={handleDone}
              style={{
                background: 'var(--accent)', border: 'none', color: '#000',
                padding: '0.75rem 2rem', borderRadius: 50, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: '0.95rem',
              }}
            >
              Continue Shopping
            </button>
          </>
        )}
      </div>
    </div>
  )
}
