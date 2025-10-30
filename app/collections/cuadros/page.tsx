import ProductCard from '../../../components/ProductCard'
import PorscheCarousel from '../../../components/PorscheCarousel'
import LightRays from '../../../components/LightRays'
import BlurText from '../../../components/BlurText'

// Load all images from the public/classic porsche edition folder
const porscheFiles = [
  'porsche (1).jpg',
  'porsche (2).jpg',
  'porsche (3).jpg',
  'porsche (4).jpg',
  'porsche (5).jpg',
  'porsche (6).jpg',
  'porsche (7).jpg',
  'porsche (8).jpg',
  'porsche (9).jpg'
]

const sample = porscheFiles.map((name, i) => ({
  id: `p${i + 1}`,
  title: `Porsche ${i + 1}`,
  price: '79.00',
  img: encodeURI(`/classic porsche edition/${name}`)
}))

// Japanese Legends samples (showed below the Porsche section)
// Keep a canonical list, then filter to only files that include "(1)" in their name
const japaneseFilesAll = [
  'japo1 (1).jpg',
  'japo2 (1).jpg',
  'japo3 (1).jpg',
  'japo4 (1).jpg',
  'japo5 (1).jpg',
  'japo6 (1).jpg'
]

// per your request use only files whose filename contains "(1)"
const japaneseFiles = japaneseFilesAll.filter((n) => n.includes('(1)'))

const japaneseSample = japaneseFiles.map((name, i) => ({
  id: `jap${i + 1}`,
  title: `Japanese ${i + 1}`,
  price: '79.00',
  img: encodeURI(`/japanese legends/${name}`),
  imgFit: 'contain' as const
}))

// Modern Beasts samples (same pattern as Japanese Legends)
const modernFilesAll = [
  'modern1 (1).jpg',
  'modern2 (1).jpg',
  'modern3 (1).jpg',
  'modern4 (1).jpg',
  'modern5 (1).jpg'
]

const modernFiles = modernFilesAll.filter((n) => n.includes('(1)'))

const modernSample = modernFiles.map((name, i) => ({
  id: `mod${i + 1}`,
  title: `Modern Beast ${i + 1}`,
  price: '79.00',
  img: encodeURI(`/modern beasts/${name}`),
  imgFit: 'contain' as const
}))

// Timeless Classics samples (use actual files from public/timeless classics)
const timelessFiles = [
  'cocheClasico1.jpg',
  'cocheClasico2.jpg',
  'cocheClasico3.jpg',
  'cocheClasico4.jpg',
  'cocheClasico5.jpg',
  'cocheClasico6.jpg',
  'cocheClasico7.jpg',
  'cocheClasico8.jpg'
]

const timelessSample = timelessFiles.map((name, i) => ({
  id: `t${i + 1}`,
  title: `Timeless Classic ${i + 1}`,
  price: '79.00',
  img: encodeURI(`/timeless classics/${name}`)
}))

export default function CuadrosPage() {
  return (
    <section className="relative py-20 bg-black min-h-screen">
      {/* LightRays background (pointer-events-none). Use z-0 so it's above the black background but under content */}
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

      <div className="container mx-auto px-4 relative z-10">
        <div style={{ marginTop: '100px' }}>
          <BlurText
            text="Classic Porsche Edition"
            className="text-4xl font-space mb-6 font-extrabold"
            animateBy="words"
          />
        </div>

        <div className="pt-6">
          <PorscheCarousel items={sample} />
        </div>

      

        {/* Japanese Legends section directly below Classic Porsche Edition */}
        <div className="container mx-auto px-4 relative z-10">
          <div style={{ marginTop: '100px' }}>
          <BlurText
          text="Japanese Legends"
          className="text-4xl font-space mb-6 font-extrabold"
          animateBy="words"
          />
        </div>

        <div className="pt-6">
          <PorscheCarousel items={japaneseSample} />
        </div>

      </div>

      {/* Modern Beasts section below Japanese Legends (same layout) */}
      <div className="container mx-auto px-4 relative z-10">
        <div style={{ marginTop: '100px' }}>
          <BlurText
            text="Modern Beasts"
            className="text-4xl font-space mb-6 font-extrabold"
            animateBy="words"
          />
        </div>

        <div className="pt-6">
          <PorscheCarousel items={modernSample} />
        </div>

      </div>

      {/* Timeless Classics section below Modern Beasts (same layout as Classic Porsche Edition) */}
      <div className="container mx-auto px-4 relative z-10">
        <div style={{ marginTop: '100px' }}>
          <BlurText
            text="Timeless Classics"
            className="text-4xl font-space mb-6 font-extrabold"
            animateBy="words"
          />
        </div>

        <div className="pt-6">
          <PorscheCarousel items={timelessSample} />
        </div>

      </div>
    </div>
    </section>
  )
}
