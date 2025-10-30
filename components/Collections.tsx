"use client"
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

export default function Collections() {
  const [open, setOpen] = useState(false)
  const [showArrow, setShowArrow] = useState(true)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const items = [
    { href: '/collections/cuadros', label: 'Wall Art' },
    { href: '/collections/circuitos', label: 'Tracks' },
    { href: '/collections/neones', label: 'Neons' }
  ]

  // notify other parts of the app when the collections panel opens/closes
  useEffect(() => {
    try {
      const ev = new CustomEvent('collections:change', { detail: { open } })
      window.dispatchEvent(ev)
    } catch (e) {
      // ignore (server or older browsers)
    }
  }, [open])

  // hide the arrow as soon as the dropdown opens so it doesn't flash while
  // the enter animation runs; we will show it again after the exit animation
  // completes via AnimatePresence.onExitComplete
  useEffect(() => {
    if (open) setShowArrow(false)
  }, [open])

  // close dropdown if the user scrolls (fixes dropdown staying open while scrolling)
  useEffect(() => {
    if (!open) return

    function onScroll() {
      setOpen(false)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  return (
    // pinned to the very top-left of the viewport - use fixed so it's always on the viewport and above other stacking contexts
    <div ref={containerRef} className="fixed left-4 top-4 z-[9999] pointer-events-auto">
      {/*
        Mobile hit area: adding a subtle translucent background and extra padding on small screens
        while keeping it transparent on md+ so visual remains unchanged on desktop.
      */}
      <div className="rounded-md -m-2 p-2 bg-white/5 md:bg-transparent md:-m-0 md:p-0">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setOpen((s) => !s)
          }}
          aria-expanded={open}
          // keep only white text and remove background so it sits directly on the hero image (desktop)
          className="inline-flex items-center gap-2 text-sm text-white/95 px-3 py-2 pointer-events-auto"
        >
          <span className="font-medium">Collections</span>
          <span className="text-xs">{open ? '▴' : '▾'}</span>
        </button>
      </div>

      <AnimatePresence onExitComplete={() => setShowArrow(true)}>
        {open && (
          // dropdown has no background or rounded box — only white text items
          <motion.div
            key="collections-dropdown"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            className="mt-2 w-[18rem] md:w-[22rem] bg-transparent p-0 pointer-events-auto"
          >
            <motion.ul className="flex flex-col gap-2" initial="hidden" animate="visible" exit="hidden" variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } }
            }}>
              {items.map((it) => (
                <motion.li key={it.href} className="text-3xl md:text-5xl leading-tight font-space text-white" variants={{
                  hidden: { opacity: 0, y: -8 },
                  visible: { opacity: 1, y: 0 }
                }} transition={{ duration: 0.28 }}>
                  <Link href={it.href} className="block hover:underline bg-transparent" onClick={() => setOpen(false)}>
                    {it.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
      {/* show a small back arrow when collections is closed and the dropdown is not animating */}
      {showArrow && !open && (
        <div className="mt-2 flex justify-start">
          <button
            aria-label="Volver"
            onClick={() => window.history.back()}
            className="w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60"
          >
            ‹
          </button>
        </div>
      )}
      {/* close when clicking outside or pressing Escape */}
      <OutsideClickEffect refContainer={containerRef} open={open} setOpen={setOpen} />
    </div>
  )
}

function OutsideClickEffect({
  refContainer,
  open,
  setOpen
}: {
  refContainer: React.RefObject<HTMLDivElement | null>
  open: boolean
  setOpen: (v: boolean) => void
}) {
  useEffect(() => {
    if (!open) return

    function onDocClick(e: MouseEvent) {
      const el = refContainer.current
      if (!el) return
      if (e.target instanceof Node && !el.contains(e.target)) {
        setOpen(false)
      }
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('click', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, refContainer, setOpen])

  return null
}
