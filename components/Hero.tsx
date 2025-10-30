"use client"
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import TextPressure from './TextPressure'
// Collections moved to Navbar so it's not blocked by header stacking contexts

export default function Hero() {
  const [hideText, setHideText] = useState(false)

  useEffect(() => {
    function onCollections(e: Event) {
      // event detail contains { open }
      const detail = (e as CustomEvent).detail as { open?: boolean }
      setHideText(Boolean(detail?.open))
    }

    window.addEventListener('collections:change', onCollections as EventListener)
    return () => window.removeEventListener('collections:change', onCollections as EventListener)
  }, [])

  return (
    <section className="relative overflow-hidden mt-0 min-h-screen">
      {/* background video (uses ferrari-GIF.webm placed in public/) */}
      <div className="absolute inset-0 -z-30">
        <video className="w-full h-full object-cover" autoPlay muted loop playsInline poster="/hero-placeholder.jpg">
          <source src="/ferrari-GIF.webm" type="video/webm" />
          {/* fallback for browsers that don't support WebM */}
          <img src="/hero-placeholder.jpg" alt="Garage gallery background" className="w-full h-full object-cover" />
        </video>
      </div>

      {/* subtle overlay to ensure text contrast */}
      <div className="absolute inset-0 bg-black/50 -z-20" />

      <div className="relative z-20 flex min-h-screen items-end pb-20 md:pb-32">
        <div className="container mx-auto px-4 text-center">
          <AnimatePresence>
            {!hideText && (
              <motion.div key="hero-text" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.4 }}>
                <div style={{ position: 'relative', height: 300 }}>
                  <TextPressure text="Where speed becomes art" flex={true} alpha={false} stroke={false} width={true} weight={true} italic={true} textColor="#ffffff" strokeColor="#ff0000" minFontSize={36} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
