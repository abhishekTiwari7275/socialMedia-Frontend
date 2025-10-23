import './globals.css'
import { ReactNode } from 'react'

export const metadata = { title: 'Social Feed', description: 'Facebook-like Social Feed' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="app-body">
        <header className="app-header">
          <h1>Social Feed</h1>
        </header>
        <main className="app-main">{children}</main>
      </body>
    </html>
  )
}
