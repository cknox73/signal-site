import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Signal — Capital Allocator Intelligence | Callum Knox',
  description:
    'Structured sector and company intelligence for PE, VC, and family office investors. Built on intelligence doctrine. Delivered before the market moves.',
  openGraph: {
    title: 'Signal — Capital Allocator Intelligence',
    description:
      'Structured sector and company intelligence for PE, VC, and family office investors.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
