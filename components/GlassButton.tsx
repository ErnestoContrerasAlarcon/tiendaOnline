"use client"
import React, { useState } from 'react'

type GlassButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: React.ReactNode
  className?: string
}

export default function GlassButton({ children, className = '', ...props }: GlassButtonProps) {
  const [hovered, setHovered] = useState(false)

  const baseStyle: React.CSSProperties = {
    background: 'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))',
    border: '1px solid rgba(255,255,255,0.12)',
    backdropFilter: `blur(${hovered ? 14 : 10}px) saturate(140%)`,
    WebkitBackdropFilter: `blur(${hovered ? 14 : 10}px) saturate(140%)`,
    boxShadow: hovered
      ? 'inset 0 1px 0 rgba(255,255,255,0.06), 0 10px 30px rgba(2,6,23,0.7), 0 2px 8px rgba(0,0,0,0.35)'
      : 'inset 0 1px 0 rgba(255,255,255,0.03), 0 8px 24px rgba(2,6,23,0.6)'
  }

  // colored rim + subtle noise implemented with layers
  return (
    <button
      {...props}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-flex items-center justify-center w-full px-4 py-2 rounded-md text-sm text-white overflow-hidden ${className}`}
      style={baseStyle}
    >
      {/* colored rim */}
      <span
        aria-hidden
        className="absolute inset-0 pointer-events-none rounded-md"
        style={{
          boxShadow: 'inset 0 0 40px rgba(255,255,255,0.02), inset 0 0 18px rgba(0,140,255,0.03)',
          mixBlendMode: 'screen',
          opacity: hovered ? 1 : 0.8
        }}
      />

      {/* sheen layer */}
      <span
        aria-hidden
        className="absolute top-0 left-[-60%] h-full w-[160%] pointer-events-none rounded-md"
        style={{
          background: 'linear-gradient(90deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 10%, rgba(255,255,255,0.02) 30%, rgba(255,255,255,0) 60%)',
          transform: hovered ? 'translateX(100%)' : 'translateX(0%)',
          transition: 'transform 650ms cubic-bezier(.2,.9,.2,1)'
        }}
      />

      {/* subtle noise overlay */}
      <span
        aria-hidden
        className="absolute inset-0 pointer-events-none rounded-md"
        style={{
          backgroundImage:
            'linear-gradient(transparent 0 2px, rgba(255,255,255,0.015) 2px), linear-gradient(90deg, rgba(0,0,0,0.02), rgba(255,255,255,0.01))',
          opacity: 0.6
        }}
      />

      <span className="relative z-10">{children}</span>
    </button>
  )
}
