import Link from 'next/link'

export default function CollectionsIndex() {
  const cols = [
    { href: '/collections/cuadros', label: 'Cuadros' },
    { href: '/collections/circuitos', label: 'Circuitos' },
    { href: '/collections/neones', label: 'Neones Racing' }
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-space mb-6">Collections</h1>
        <p className="text-neutral-300 mb-8">Explora nuestras colecciones.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {cols.map((c) => (
            <Link key={c.href} href={c.href} className="block p-6 bg-white/5 rounded-lg hover:bg-white/10">
              <h2 className="text-2xl font-medium text-white mb-2">{c.label}</h2>
              <p className="text-neutral-400 text-sm">Ver productos de la colección {c.label} →</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
