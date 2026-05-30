import type { Metadata } from 'next'
import './globals.css'
import Header from './components/header/page'
import Footer from './components/footer/page'

export const metadata: Metadata = {
  title: 'Ineil Grenth S. Aquino | Portfolio',
  description: 'Personal portfolio of Ineil Grenth S. Aquino — BSIT Student at PLSP.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="page-wrapper">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}