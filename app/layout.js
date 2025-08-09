import './globals.css'
import Header from '../components/Header'

export const metadata = {
  title: 'Ticketing App',
  description: 'Frontend-only ticketing app for CPAN 212 Lab 5',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="max-w-4xl mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  )
}
