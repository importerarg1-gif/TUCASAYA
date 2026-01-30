import Image from "next/image"

const interiors = [
  { image: "/images/dormitorio.jpg", label: "Dormitorios amplios" },
  { image: "/images/living.jpg", label: "Living comedor" },
  { image: "/images/cocina.jpg", label: "Cocina equipada" },
  { image: "/images/bano1.jpg", label: "Baño completo" },
  { image: "/images/bano2.jpg", label: "Sanitarios modernos" },
  { image: "/images/espacio-versatil.jpg", label: "Espacios versátiles" },
]

export function InteriorsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Interiores de calidad
          </h3>
          <p className="text-gray-600">
            Todos nuestros modelos incluyen terminaciones modernas y funcionales
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {interiors.map((interior, index) => (
            <div
              key={index}
              className="relative aspect-square rounded-xl overflow-hidden group"
            >
              <Image
                src={interior.image || "/placeholder.svg"}
                alt={interior.label}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white font-medium">
                {interior.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
