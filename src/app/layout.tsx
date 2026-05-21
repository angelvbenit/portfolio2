import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Angel Benit Veronica J. — Data Scientist & Analyst',
  description: 'MSc Business Analytics · AI Research · Data Strategy · Bangalore',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
