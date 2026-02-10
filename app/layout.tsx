import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata = {
  title: 'EventFlow - Live Event Management',
  description: 'Sophisticated event management SaaS for creators and attendees',
  generator: 'v0.app',
}

export const viewport = {
  themeColor: '#10b981',
  userScalable: true,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background text-foreground">{children}</body>
    </html>
  )
}
