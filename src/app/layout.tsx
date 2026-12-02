import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Angel Benit Veronica J. — Data Scientist Analyst',
  description: 'MSc Business Analytics, Post Graduate Diploma in Management Analytics, BE in Computer Science & Engineering',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
