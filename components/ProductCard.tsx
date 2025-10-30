"use client"
import Link from 'next/link'
import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import GlassButton from './GlassButton'
import BlurText from './BlurText'

export default function ProductCard({
  id,
  title,
  price,
  image,
  showTitle = true,
  href,
  imageFit = 'cover',
}: {
  id: string
  title: string
  price: string
  image: string
  showTitle?: boolean
  href?: string
  imageFit?: 'cover' | 'contain'
}) {
  // Tilt / 3D motion values
  const ref = useRef<HTMLElement | null>(null)
  const rotateXMotion = useMotionValue(0)
  const rotateYMotion = useMotionValue(0)
  const scaleMotion = useMotionValue(1)

  const springConfig = { damping: 30, stiffness: 100, mass: 2 }
  const rotateX = useSpring(rotateXMotion, springConfig)
  const rotateY = useSpring(rotateYMotion, springConfig)
  const scale = useSpring(scaleMotion, springConfig)

  const [lastY, setLastY] = useState(0)

  const rotateAmplitude = 12 // degrees of max rotation

  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.unobserve(ref.current as Element)
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  function handleMouse(e: React.MouseEvent<HTMLElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = e.clientX - rect.left - rect.width / 2
    const offsetY = e.clientY - rect.top - rect.height / 2

    const rotationX = (offsetY / (rect.height / 2)) * -rotateAmplitude
    const rotationY = (offsetX / (rect.width / 2)) * rotateAmplitude

    rotateXMotion.set(rotationX)
    rotateYMotion.set(rotationY)

    const velocityY = offsetY - lastY
    // small reactive feeling on Y movement (not used visually here but kept for future)
    setLastY(offsetY)
  }

  function handleMouseEnter() {
    scaleMotion.set(1.04)
  }

  function handleMouseLeave() {
    rotateXMotion.set(0)
    rotateYMotion.set(0)
    scaleMotion.set(1)
  }
  const parentInitial = { filter: 'blur(12px)', opacity: 0, y: -20 }

  return (
    <motion.article
      ref={ref}
      className="card-bg rounded-md p-3 shadow-sm flex flex-col w-56 [perspective:900px]"
      initial={parentInitial}
      animate={inView ? { filter: 'blur(0px)', opacity: 1, y: 0 } : parentInitial}
  transition={{ duration: 1.0, ease: [0.2, 0.9, 0.2, 1] }}
    >
      <Link href={href ?? `/product/${id}`} className="block flex-1">
        <motion.div
          className="w-full h-36 bg-transparent rounded overflow-hidden mb-3 [transform-style:preserve-3d] will-change-transform"
          style={{ rotateX: rotateX as any, rotateY: rotateY as any, scale: scale as any }}
          onMouseMove={handleMouse}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          initial={{ filter: 'blur(10px)', opacity: 0, y: -30 }}
          animate={
            inView
              ? { filter: 'blur(0px)', opacity: 1, y: 0 }
              : { filter: 'blur(10px)', opacity: 0, y: -30 }
          }
          transition={{ duration: 1.0, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <img src={image} alt={title} className="w-full h-full" style={{ objectFit: imageFit as any, objectPosition: 'center' }} />
        </motion.div>

        {showTitle && (
          <BlurText text={title} className="font-space text-lg" animateBy="words" />
        )}
        <p className="text-sm text-gray-400">${price}</p>
      </Link>

      {/* Snipcart buy button (demo) - replace data-item-url with absolute URL in production if needed */}
      <div className="mt-3">
        <GlassButton
          className="snipcart-add-item"
          data-item-id={id}
          data-item-name={title}
          data-item-price={price}
          data-item-url={`/product/${id}`}
          data-item-image={image}
        >
          Comprar
        </GlassButton>
      </div>
    </motion.article>
  )
}
