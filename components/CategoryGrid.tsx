"use client"
import Link from 'next/link'
import { motion } from 'framer-motion'

const categories = [
  { id: 'cuadros', title: 'Cuadros', desc: 'Impresiones en alta calidad', image: '/placeholder-1.jpg' },
  { id: 'circuitos', title: 'Circuitos', desc: 'Mapas y posters de circuitos', image: '/placeholder-2.jpg' },
  { id: 'neones', title: 'Neones Racing', desc: 'Iluminación y leds decorativos', image: '/placeholder-3.jpg' }
]

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {categories.map((c, i) => (
        <motion.article key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card-bg rounded-lg p-4">
          <Link href={`/collections/${c.id}`} className="flex items-center gap-4">
            <img src={c.image} alt={c.title} className="w-20 h-20 object-cover rounded" />
            <div>
              <h3 className="font-space text-lg">{c.title}</h3>
              <p className="text-sm text-gray-400">{c.desc}</p>
            </div>
          </Link>
        </motion.article>
      ))}
    </div>
  )
}
