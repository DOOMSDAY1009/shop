'use client'

import { useEffect, useState } from 'react'

interface ToastProps {
  message: string
  visible: boolean
}

export default function Toast({ message, visible }: ToastProps) {
  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      left: '50%',
      transform: `translateX(-50%) translateY(${visible ? '0' : '100px'})`,
      background: 'var(--card)',
      border: '1px solid var(--accent)',
      color: 'var(--text)',
      padding: '0.7rem 1.4rem',
      borderRadius: '50px',
      fontSize: '0.88rem',
      zIndex: 400,
      transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
      whiteSpace: 'nowrap',
      pointerEvents: 'none',
    }}>
      {message}
    </div>
  )
}
