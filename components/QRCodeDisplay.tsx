'use client'

import { useEffect, useRef } from 'react'

interface QRCodeDisplayProps {
  value: string
}

export default function QRCodeDisplay({ value }: QRCodeDisplayProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !value) return
    containerRef.current.innerHTML = ''

    import('qrcode').then((QRCode) => {
      const canvas = document.createElement('canvas')
      containerRef.current!.appendChild(canvas)
      QRCode.toCanvas(canvas, value, {
        width: 220,
        margin: 1,
        color: { dark: '#000000', light: '#ffffff' },
      })
    })
  }, [value])

  return (
    <div
      ref={containerRef}
      style={{
        width: 220,
        height: 220,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f5f5f5',
        borderRadius: 6,
      }}
    >
      <div style={{
        width: 36, height: 36,
        border: '3px solid #ddd',
        borderTopColor: '#333',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
      }} />
    </div>
  )
}
