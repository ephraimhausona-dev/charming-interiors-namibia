import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Charming Interiors Namibia — Phygital Furniture & Design',
  description:
    'Experience furniture differently. Design, visualise, and craft your perfect interior with our 3D configurator, Web AR, and bespoke crafting service.',
  openGraph: {
    title: 'Charming Interiors Namibia',
    description: 'Phygital furniture and interior design studio in Namibia.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-cream text-charcoal antialiased">
        {children}
      </body>
    </html>
  )
}
