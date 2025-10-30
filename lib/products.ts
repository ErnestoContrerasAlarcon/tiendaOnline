export type Product = {
  id: string
  title: string
  description: string
  price: number
  images: string[]
  variants?: {
    sizes?: string[]
    colors?: string[]
  }
}

export const products: Product[] = [
  {
    id: 'p1',
    title: 'Cuadro Classic GT',
    description: 'Impresión en lienzo de alta calidad del Classic GT con acabado mate. Disponible en varios tamaños y marcos.',
    price: 79.0,
    images: ['/placeholder-1.jpg', '/placeholder-2.jpg', '/placeholder-3.jpg'],
    variants: { sizes: ['30x40', '50x70', '70x100'], colors: ['Negro', 'Blanco'] }
  },
  {
    id: 'p2',
    title: 'Poster Circuito Nürburgring',
    description: 'Poster detallado del circuito de Nürburgring, impresión en papel fotográfico premium.',
    price: 29.0,
    images: ['/placeholder-2.jpg', '/placeholder-3.jpg'],
    variants: { sizes: ['A3', 'A2'], colors: ['Matte'] }
  },
  {
    id: 'p3',
    title: 'Neón Racing Red',
    description: 'Neón decorativo color rojo, ideal para garajes y salas de exposiciones. Incluye transformador y montaje.',
    price: 49.0,
    images: ['/placeholder-3.jpg', '/placeholder-1.jpg'],
    variants: { sizes: ['Pequeño', 'Mediano', 'Grande'], colors: ['Rojo'] }
  }
]

export function getProductById(id: string) {
  return products.find((p) => p.id === id) || null
}

export function getAllProductIds() {
  return products.map((p) => p.id)
}
