import './globals.css'
import { ReactNode } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Garage Gallery',
  description: 'Cuadros, posters y neones racing — decoraciones y arte para fans del motor.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-brand text-gray-100 font-inter min-h-screen">
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />

          {/* Snipcart integration (demo): replace DATA_API_KEY with your public key */}
          <link rel="stylesheet" href="https://cdn.snipcart.com/themes/v3.4.1/default/snipcart.css" />
          <div id="snipcart" data-api-key="YOUR_SNIPCART_PUBLIC_API_KEY" hidden />
          <script async src="https://cdn.snipcart.com/themes/v3.4.1/default/snipcart.js"></script>
        </div>
      </body>
    </html>
  )
}
