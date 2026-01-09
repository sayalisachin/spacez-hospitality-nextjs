import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Spacez - Offers',
  description: 'Exclusive offers and deals on Spacez',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
