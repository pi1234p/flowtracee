import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FlowTrace',
  description: 'A gentle way to trace how your day flows',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-warm-gradient app-font">
        {children}
      </body>
    </html>
  )
}
