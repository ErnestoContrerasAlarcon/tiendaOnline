"use client"
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import type { Product } from '../lib/products'

export default function ProductDetail({ product, selectedImage }: { product: Product; selectedImage?: string }) {
  // If the page was opened from the Porsche carousel, a selectedImage is passed
  // via query. Use that image first and show simplified options.
  // We'll map each cuadro/porsche product to an explicit set of images:
  // main image:   /classic porsche edition/porsche (N).jpg
  // sample image1: /classic porsche edition (muestra)/porscheN (1).jpg
  // sample image2: /classic porsche edition (muestra)/porscheN (2).jpg
  // where N is the product number (extracted from id or title). This makes the mapping
  // deterministic and avoids relying on directory ordering.

  // If this page represents a Porsche item (ids used by the carousel start with 'p'),
  // show the Porsche sample images. Otherwise fall back to the product images.
  const isJapanese = String(product.id).toLowerCase().startsWith('jap') || String(product.title).toLowerCase().includes('japanese')
  const isModern = String(product.id).toLowerCase().startsWith('mod') || String(product.title).toLowerCase().includes('modern')
  const isTimeless = String(product.id).toLowerCase().startsWith('t') || String(product.title).toLowerCase().includes('timeless')

  const images = (() => {
    // apply Porsche-sample mapping for products that are part of the "cuadros" family
    // or for ids starting with 'p'. This will show the main Porsche image plus the two
    // images that correspond to that product (3 images total when available).
    const isCuadro = String(product.title).toLowerCase().includes('cuadro')

  if (product.id?.startsWith?.('p') || isCuadro) {
      // extract number N from id (pN) or from title, fallback to 1
      let num = Number(String(product.id).replace(/\D/g, '')) || 0
      if (!num) {
        const m = String(product.title).match(/(\d+)/)
        num = m ? Number(m[1]) : 1
      }

  // use plain (decoded) paths so deduplication works when selectedImage is decoded
      const mainPath = `/classic porsche edition/porsche (${num}).jpg`
      const sample1 = `/classic porsche edition (muestra)/porsche${num} (1).jpg`
      const sample2 = `/classic porsche edition (muestra)/porsche${num} (2).jpg`

      // assemble preferred order: selectedImage (if present), then main, sample1, sample2, sample3, sample4
      const ordered = selectedImage
        ? [selectedImage, mainPath, sample1, sample2]
        : [mainPath, sample1, sample2]
      // remove duplicates while preserving order and allow up to 5 images
      const deduped = Array.from(new Set(ordered)).filter(Boolean).slice(0, 5)
      return deduped.length ? deduped : [mainPath]
    }
    // If this is a Japanese product, build a four-image set (main + 3 muestras)
    if (isJapanese) {
      // extract number N from id (japN) or from title, fallback to 1
      let num = Number(String(product.id).replace(/\D/g, '')) || 0
      if (!num) {
        const m = String(product.title).match(/(\d+)/)
        num = m ? Number(m[1]) : 1
      }

      const mainPath = `/japanese legends/japo${num} (1).jpg`
      const sample1 = `/japanese legends/japo${num} (2).jpg`

      // per-product muestras from the "japanese legends (muestra)" folder (muestraN (1/2))
      const muestra1 = `/japanese legends (muestra)/muestra${num} (1).jpg`
      const muestra2 = `/japanese legends (muestra)/muestra${num} (2).jpg`

      // Build the preferred set: selectedImage (if present), then main, sample1, and the two muestras
      const ordered = selectedImage
        ? [selectedImage, mainPath, sample1, muestra1, muestra2]
        : [mainPath, sample1, muestra1, muestra2]

      // dedupe and limit to 4 images total
      const deduped = Array.from(new Set(ordered)).filter(Boolean).slice(0, 4)
      return deduped.length ? deduped : [mainPath]
    }

    // If this is a Modern Beasts product, build an image set like Japanese
    if (isModern) {
      // extract number N from id (modN) or from title, fallback to 1
      let num = Number(String(product.id).replace(/\D/g, '')) || 0
      if (!num) {
        const m = String(product.title).match(/(\d+)/)
        num = m ? Number(m[1]) : 1
      }

      const mainPath = `/modern beasts/modern${num} (1).jpg`
      const sample1 = `/modern beasts/modern${num} (2).jpg`

      // per-product muestras from the "modern beasts (muestra)" folder (muestraN (1/2))
      const muestra1 = `/modern beasts (muestra)/muestra${num} (1).jpg`
      const muestra2 = `/modern beasts (muestra)/muestra${num} (2).jpg`

      const ordered = selectedImage
        ? [selectedImage, mainPath, sample1, muestra1, muestra2]
        : [mainPath, sample1, muestra1, muestra2]

      const deduped = Array.from(new Set(ordered)).filter(Boolean).slice(0, 4)
      return deduped.length ? deduped : [mainPath]
    }

    // If this is a Timeless Classics product, build a set with main + two muestras
    if (isTimeless) {
      // extract number N from id (tN) or from title, fallback to 1
      let num = Number(String(product.id).replace(/\D/g, '')) || 0
      if (!num) {
        const m = String(product.title).match(/(\d+)/)
        num = m ? Number(m[1]) : 1
      }

      const mainPath = `/timeless classics/cocheClasico${num}.jpg`
      const muestra1 = `/timeless classics (muestra)/muestra${num} (1).jpg`
      const muestra2 = `/timeless classics (muestra)/muestra${num} (2).jpg`

      const ordered = selectedImage ? [selectedImage, mainPath, muestra1, muestra2] : [mainPath, muestra1, muestra2]
      const deduped = Array.from(new Set(ordered)).filter(Boolean).slice(0, 4)
      return deduped.length ? deduped : [mainPath]
    }

    return selectedImage ? [selectedImage, ...product.images.filter((i) => i !== selectedImage)] : product.images
  })()
  const [mainIndex, setMainIndex] = useState(0)
  const thumbsRef = useRef<HTMLDivElement | null>(null)
  const mainRef = useRef<HTMLDivElement | null>(null)
  const [thumbsInView, setThumbsInView] = useState(false)
  const [mainInView, setMainInView] = useState(false)
  const detailsRef = useRef<HTMLDivElement | null>(null)
  const [detailsInView, setDetailsInView] = useState(false)

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    if (thumbsRef.current) {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setThumbsInView(true)
            obs.unobserve(thumbsRef.current as Element)
          }
        },
        { threshold: 0.1 }
      )
      obs.observe(thumbsRef.current)
      observers.push(obs)
    }

    if (mainRef.current) {
      const obsMain = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setMainInView(true)
            obsMain.unobserve(mainRef.current as Element)
          }
        },
        { threshold: 0.1 }
      )
      obsMain.observe(mainRef.current)
      observers.push(obsMain)
    }

    if (detailsRef.current) {
      const obsDetails = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setDetailsInView(true)
            obsDetails.unobserve(detailsRef.current as Element)
          }
        },
        { threshold: 0.05 }
      )
      obsDetails.observe(detailsRef.current)
      observers.push(obsDetails)
    }

    return () => observers.forEach(o => o.disconnect())
  }, [])

  // If selectedImage is present we override sizes to the requested list
  const defaultSizes = selectedImage ? ['30x40', '40x50', '50x70', '60x80'] : (product.variants?.sizes ?? [])
  // For Japanese or Modern Beasts products, offer color choices Blanco/Negro. Otherwise use product variants.
  const defaultColors = selectedImage
    ? (isJapanese || isModern || isTimeless ? ['Blanco', 'Negro'] : [])
    : (product.variants?.colors ?? (isJapanese || isModern || isTimeless ? ['Blanco', 'Negro'] : []))

  const [size, setSize] = useState(defaultSizes[0] ?? '')
  const [color, setColor] = useState(defaultColors[0] ?? '')

  const selectedId = `${product.id}-${size || 'default'}${color ? `-${color}` : ''}`
  const itemName = `${product.title}${size ? ` · ${size}` : ''}${color ? ` · ${color}` : ''}`.trim()

  return (
    <div className="container mx-auto px-6 pt-32 pb-12">
      {/* add extra top padding so page content doesn't overlap the navbar logo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div>
          <motion.div ref={mainRef} className="w-full h-[420px] rounded overflow-hidden mb-3 relative"
            initial={{ filter: 'blur(12px)', opacity: 0, y: -20 }}
            animate={mainInView ? { filter: 'blur(0px)', opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, ease: [0.2, 0.9, 0.2, 1] }}
          >
            {/* show the full image (no cropping). Remove the container background so there are no blue side bars. */}
            <Image src={images[mainIndex]} alt={product.title} fill style={{ objectFit: 'contain', objectPosition: 'center' }} />
          </motion.div>

          {/* thumbnails: display up to 3 thumbnails inline (row) and show the whole image */}
          <div className="flex items-center gap-3 mt-4" ref={thumbsRef}>
            {images.map((src, i) => (
              <motion.button
                key={src}
                onClick={() => setMainIndex(i)}
                initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
                animate={thumbsInView ? { filter: 'blur(0px)', opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.9, 0.2, 1] }}
                className={`w-28 h-28 rounded overflow-hidden border flex items-center justify-center ${i === mainIndex ? 'border-neutral-400' : 'border-transparent'}`}>
                <Image
                  src={src}
                  alt={`${product.title} ${i}`}
                  width={112}
                  height={112}
                  style={{ objectFit: 'contain', objectPosition: 'center' }}
                />
              </motion.button>
            ))}
          </div>

        </div>

        <motion.div ref={detailsRef}
          initial={{ filter: 'blur(12px)', opacity: 0, y: -12 }}
          animate={detailsInView ? { filter: 'blur(0px)', opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <h1 className="text-2xl font-space mb-2">{product.title}</h1>
          {/* Hide original description when a selectedImage is provided (carousel -> product) */}
          {!selectedImage && <p className="text-gray-300 mb-4">{product.description}</p>}
          <div className="text-2xl font-semibold mb-4">${Number(product.price).toFixed(2)}</div>

          {defaultSizes.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm text-gray-300 mb-2">Tamaño</label>
              <div className="flex gap-2">
                {defaultSizes.map((s) => (
                  <button key={s} onClick={() => setSize(s)} className={`px-3 py-1 rounded ${size === s ? 'bg-neutral-600 text-white' : 'bg-neutral-800 text-neutral-300'}`}>{s} cm</button>
                ))}
              </div>
            </div>
          )}

          {defaultColors.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm text-gray-300 mb-2">Color</label>
              <div className="flex gap-2">
                {defaultColors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`px-3 py-1 rounded ${color === c ? 'bg-neutral-600 text-white' : 'bg-neutral-800 text-neutral-300'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex gap-4">
            <button
              className="snipcart-add-item px-6 py-3 bg-neutral-700 text-white rounded"
              data-item-id={selectedId}
              data-item-name={itemName}
              data-item-price={product.price}
              data-item-url={`/product/${product.id}`}
              data-item-image={images[mainIndex]}
            >
              Comprar ahora
            </button>

            <button className="snipcart-add-item px-6 py-3 border border-gray-700 rounded text-sm text-gray-200" data-item-id={selectedId} data-item-name={itemName} data-item-price={product.price} data-item-url={`/product/${product.id}`} data-item-image={images[mainIndex]}>
              Añadir al carrito
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
