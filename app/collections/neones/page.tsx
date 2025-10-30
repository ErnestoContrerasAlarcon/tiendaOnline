import ProductCard from '../../../components/ProductCard'

const sample = [
  { id: 'n1', title: 'Neón Racing Red', price: '49.00', img: '/placeholder-3.jpg' },
  { id: 'n2', title: 'Neón Blue', price: '49.00', img: '/placeholder-1.jpg' },
  { id: 'n3', title: 'Neón Custom', price: '79.00', img: '/placeholder-2.jpg' }
]

export default function NeonesPage() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-space mb-6">Neones Racing</h1>
        <p className="text-neutral-300 mb-8">Neones y letreros para dar ambiente racing.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sample.map((p) => (
            <ProductCard key={p.id} id={p.id} title={p.title} price={p.price} image={p.img} />
          ))}
        </div>
      </div>
    </section>
  )
}
