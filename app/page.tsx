import Hero from '../components/Hero'
// CategoryGrid removed from homepage to avoid duplicate category cards under the gallery
import ProductCard from '../components/ProductCard'
import CircularGalleryClient from '../components/CircularGalleryClient'
import ScrollFloat from '../components/ScrollFloat'

const featured = [
  { id: 'p1', title: 'Cuadro Classic GT', price: '79.00', img: '/placeholder-1.jpg' },
  { id: 'p2', title: 'Poster Circuito Nürburgring', price: '29.00', img: '/placeholder-2.jpg' },
  { id: 'p3', title: 'Neón Racing Red', price: '49.00', img: '/placeholder-3.jpg' }
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="my-12">
        <div className="container mx-auto px-4">
          <ScrollFloat containerClassName="mb-6" textClassName="font-space text-white font-extrabold text-2xl">
            Best Picks
          </ScrollFloat>
        </div>

        {/* Full-bleed gallery: placed outside the centered container so canvas can span screen edges */}
        <div className="w-full">
          <CircularGalleryClient />
        </div>
      </section>

      <section className="my-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-space">Bundle Packs</h2>
            <a href="/collections" className="text-sm text-neutral-300 hover:underline">Ver colecciones →</a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} id={p.id} title={p.title} price={p.price} image={p.img} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
