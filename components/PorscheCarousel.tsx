"use client"
import React, { useEffect, useRef, useState } from 'react'
import ProductCard from './ProductCard'

interface Item {
  id: string
  title: string
  price?: string
  img: string
  imgFit?: 'cover' | 'contain'
}

export default function PorscheCarousel({ items }: { items: Item[] }) {
  const [index, setIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const touchStartX = useRef<number | null>(null)
  const [itemWidth, setItemWidth] = useState(320)
  const [visibleCount, setVisibleCount] = useState(1)
  const GAP = 24

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [index, items])

  // measure container and compute item width / visible count
  useEffect(() => {
    const measure = () => {
      const container = containerRef.current
      if (!container) return
      const cw = container.clientWidth
      const minItem = 260 // minimum item width
      const maxItem = 420
      let count = Math.max(1, Math.floor(cw / (minItem + GAP)))
      // ensure not exceed total items
      count = Math.min(count, items.length)
      const computed = Math.floor((cw - GAP * (count - 1)) / count)
      const finalItemWidth = Math.max(Math.min(computed, maxItem), 180)
      setVisibleCount(count)
      setItemWidth(finalItemWidth)
      // clamp index
      setIndex(i => Math.min(i, Math.max(0, items.length - count)))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [items.length])

  const prev = () => setIndex(i => Math.max(0, i - 1))
  const next = () => setIndex(i => Math.min(items.length - visibleCount, i + 1))

  // swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = e.touches[0].clientX - touchStartX.current
    // threshold
    if (Math.abs(dx) > 60) {
      if (dx > 0) prev()
      else next()
      touchStartX.current = null
    }
  }
  const onTouchEnd = () => {
    touchStartX.current = null
  }

  const translate = (itemWidth + GAP) * index

  return (
    <div className="relative w-full flex items-center justify-center" ref={containerRef}>
      <button
        aria-label="Anterior"
        onClick={prev}
        className="absolute left-4 z-20 rounded-full bg-black/40 text-white p-2 hover:bg-black/60"
      >
        ‹
      </button>

      <div
        className="w-full overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="w-full" style={{ padding: '0 48px' }}>
          <div
            ref={trackRef}
            className="flex items-start gap-6 transition-transform duration-300"
            style={{ transform: `translateX(-${translate}px)` }}
          >
            {items.map((it, i) => {
              const href = `/product/${it.id}?img=${encodeURIComponent(it.img)}&price=${encodeURIComponent(
                String(it.price)
              )}&title=${encodeURIComponent(it.title)}`
              return (
                <div key={it.id} style={{ flex: `0 0 ${itemWidth}px`, width: itemWidth }}>
                  <ProductCard id={it.id} title={it.title} price={it.price ?? ''} image={it.img} showTitle={false} href={href} imageFit={it.imgFit ?? 'cover'} />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <button
        aria-label="Siguiente"
        onClick={next}
        className="absolute right-4 z-20 rounded-full bg-black/40 text-white p-2 hover:bg-black/60"
      >
        ›
      </button>
    </div>
  )
}
