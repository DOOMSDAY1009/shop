import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ShopFlow — Pay via Google Pay',
  description: 'E-commerce store with UPI / Google Pay checkout',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
