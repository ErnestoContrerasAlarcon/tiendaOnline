"use client"
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import Collections from './Collections'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    // make navbar overlay the hero: transparent and absolute so it visually merges with the hero/video
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      {/* render collections here so it's part of the header layer and not blocked by hero stacking contexts */}
      <Collections />

      {/* centered, larger logo (absolute) so it sits visually in the middle of the header */}
      <Link href="/" aria-label="Ir a inicio" className="pointer-events-auto absolute left-1/2 top-4 -translate-x-1/2 z-[9999]">
        <Image src="/garage-gallery.svg" alt="Garage Gallery" width={96} height={96} priority className="opacity-95" />
      </Link>

      <div className="container mx-auto px-4 py-4 flex items-center justify-between text-white">

        <nav className="hidden md:flex items-center gap-6 text-sm ml-auto">
          {/* other nav items can go here */}
        </nav>
        {/* fixed cart button on the far right to mirror Collections on the left */}
        <Link href="/cart" className="fixed right-4 top-4 z-[9999] px-3 py-1 rounded bg-white/10 text-white text-sm hover:bg-white/20 pointer-events-auto">Cart</Link>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="px-4 py-3 flex flex-col gap-2 bg-black/60 text-white backdrop-blur-sm">
            <Link href="/cart">Carrito</Link>
          </div>
        </div>
      )}
    </header>
  )
}
