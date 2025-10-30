"use client"
import CircularGallery from './CircularGallery'

export default function CircularGalleryClient() {
  // Use public images named cocheClasico1..5.jpg
  const items = [
    { image: '/cocheClasico1.jpg', text: 'Ford Mustang' },
    { image: '/cocheClasico2.jpg', text: 'BMW Serie 3 E30' },
    { image: '/cocheClasico3.jpg', text: 'Porsche 911' },
    { image: '/cocheClasico4.jpg', text: 'Porsche 356' },
    { image: '/cocheClasico5.jpg', text: 'Porsche 911' }
  ]

  // Fixed height wrapper so the gallery has space on the page. Enable autoplay for infinite loop.
  return (
    <div className="w-full h-96 md:h-[420px] lg:h-[520px]">
      <CircularGallery items={items} autoPlay={true} autoSpeed={0.6} />
    </div>
  )
}
