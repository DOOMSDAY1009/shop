export interface Product {
  id: number
  name: string
  emoji: string
  price: number
  desc: string
}

export interface CartItem {
  product: Product
  qty: number
}

export type Cart = Record<number, number>

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Wireless Headphones', emoji: '🎧', price: 2999, desc: 'Premium sound with 30hr battery life and ANC.' },
  { id: 2, name: 'Smart Watch',         emoji: '⌚', price: 4499, desc: 'Track fitness, notifications and more.' },
  { id: 3, name: 'Mechanical Keyboard', emoji: '⌨️', price: 3799, desc: 'RGB backlit with tactile switches.' },
  { id: 4, name: 'Portable Speaker',    emoji: '🔊', price: 1999, desc: 'Waterproof with 360° surround sound.' },
  { id: 5, name: 'Webcam HD',           emoji: '📷', price: 2299, desc: '1080p with built-in mic for clear calls.' },
  { id: 6, name: 'USB-C Hub',           emoji: '🔌', price: 1499, desc: '7-in-1 hub with HDMI, SD, and USB ports.' },
]

export const UPI_ID   = 'knikraj005@oksbi'
export const PAYEE    = 'Nikhil Kumar Pillay'
export const CURRENCY = 'INR'

export function buildUPILink(amount: number): string {
  const txnRef = 'TXN' + Date.now()
  return `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE)}&am=${amount.toFixed(2)}&cu=${CURRENCY}&tn=${encodeURIComponent('ShopFlow Order')}&tr=${txnRef}`
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`
}
