export default function Footer() {
  return (
    <footer className="border-t border-gray-800 mt-12 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-start justify-between gap-6">
        <div>
          <h4 className="font-space text-lg mb-2">Garage Gallery</h4>
          <p className="text-sm text-gray-400">Art for motor enthusiasts. Contacto: hola@garagegallery.example</p>
        </div>

        <div className="text-sm text-gray-400">
          <p>Políticas</p>
          <ul className="mt-2">
            <li><a href="/policies/privacy" className="hover:underline">Privacidad</a></li>
            <li><a href="/policies/shipping" className="hover:underline">Envíos</a></li>
          </ul>
        </div>

        <div className="text-sm text-gray-400">
          <p>Síguenos</p>
          <div className="flex gap-3 mt-2">
            <a href="#" aria-label="instagram" className="hover:text-neutral-200">IG</a>
            <a href="#" aria-label="facebook" className="hover:text-neutral-200">FB</a>
            <a href="#" aria-label="twitter" className="hover:text-neutral-200">X</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
