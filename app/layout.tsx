import type { Metadata, Viewport } from 'next'
import { DM_Sans, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const serif = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', weight: ['400', '500', '600'] })

export const metadata: Metadata = { title: 'Trading Tech Street | Learn to Trade with Perspective', description: 'Explore trading education, market insight, risk management and community with Trading Tech Street.' }
export const viewport: Viewport = { themeColor: '#f7f9ff', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`bg-background ${sans.variable} ${serif.variable}`}><body className="font-sans antialiased">{children}<Analytics /></body></html>
}
