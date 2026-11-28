import type { Metadata } from 'next'
import { Press_Start_2P, VT323 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import './tea.css'

const pixel = Press_Start_2P({ weight: '400', subsets: ['latin'], variable: '--font-pixel' })
const body = VT323({ weight: '400', subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  title: 'Tea Party · a tea encyclopedia',
  description: 'Learn about tea, discover its origins, and brew the perfect cup.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${pixel.variable} ${body.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
