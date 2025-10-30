import ProductCard from '../../../components/ProductCard'

const sample = [
  { id: 'r1', title: 'Poster Circuito Nürburgring', price: '29.00', img: '/placeholder-2.jpg' },
  { id: 'r2', title: 'Poster Spa', price: '29.00', img: '/placeholder-1.jpg' },
  { id: 'r3', title: 'Poster Le Mans', price: '29.00', img: '/placeholder-3.jpg' }
]

export default function CircuitosPage() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-space mb-6">Circuitos</h1>
        <p className="text-neutral-300 mb-8">Posters de circuitos clásicos y modernos.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sample.map((p) => (
            <ProductCard key={p.id} id={p.id} title={p.title} price={p.price} image={p.img} />
          ))}
        </div>
      </div>
    </section>
  )
}
