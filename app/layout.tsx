import type { Metadata } from 'next'
import { Atkinson_Hyperlegible } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

const atkinson = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-atkinson',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Job Site Manager Training Roadmap — TruBlue of Kenosha',
  description:
    'Wisconsin-specific certification and training roadmap for the TruBlue of Kenosha job site manager — interactive progress tracking, cost breakdowns, and a week-by-week plan.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${atkinson.variable} ${GeistMono.variable}`}>
      <body className="font-sans bg-stone-50 text-stone-900">{children}</body>
    </html>
  )
}
