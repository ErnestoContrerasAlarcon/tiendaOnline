import { getProductById, getAllProductIds } from '../../../lib/products'
import ProductDetail from '../../../components/ProductDetail'
import LightRays from '../../../components/LightRays'
import { notFound } from 'next/navigation'

type Props = {
  params: { id: string }
  searchParams?: { img?: string; title?: string; price?: string }
}

export async function generateMetadata({ params }: Props) {
  const product = getProductById(params.id)
  if (!product) return { title: 'Producto no encontrado' }
  return {
    title: `${product.title} — Garage Gallery`,
    description: product.description
  }
}

export async function generateStaticParams() {
  return getAllProductIds().map((id: string) => ({ id }))
}

export default function ProductPage({ params, searchParams }: Props) {
  const product = getProductById(params.id)

  // If a product isn't in the catalog but the carousel passed an img via query,
  // construct a minimal product object so the page can render the selected image.
  let pageProduct = product
  if (!product && searchParams?.img) {
    pageProduct = {
      id: params.id,
      title: searchParams.title ? decodeURIComponent(searchParams.title) : 'Producto',
      description: '',
      price: searchParams?.price ? Number(searchParams.price) : 79.0,
      images: [decodeURIComponent(searchParams.img)]
    }
  }

  if (!pageProduct) return notFound()

  return (
    <section className="relative py-20 bg-black min-h-screen">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <LightRays
          raysOrigin="top-center"
          raysColor="#9BD7FF"
          raysSpeed={0.8}
          lightSpread={1.2}
          rayLength={2.5}
          pulsating={true}
          fadeDistance={1.2}
          saturation={0.95}
          followMouse={true}
          mouseInfluence={0.12}
          noiseAmount={0.02}
          distortion={0.12}
        />
      </div>

      <div className="relative z-10">
        <ProductDetail
          product={pageProduct as any}
          selectedImage={searchParams?.img ? decodeURIComponent(searchParams.img) : undefined}
        />
      </div>
    </section>
  )
}
