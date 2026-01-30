import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bed, Bath, Maximize } from "lucide-react"
import Image from "next/image"

const models = [
  {
    name: "Modelo Compacto",
    image: "/images/modelo-compacto.jpg",
    size: "36m²",
    bedrooms: 2,
    bathrooms: 1,
    description: "Ideal para parejas o familias pequeñas. Diseño eficiente y funcional.",
  },
  {
    name: "Modelo Premium",
    image: "/images/modelo-familiar.jpg",
    size: "64m²",
    bedrooms: 2,
    bathrooms: 1,
    description: "Acabados de alta calidad con revestimiento de madera. Diseño elegante y funcional.",
  },
  {
    name: "Modelo Compacto final",
    image: "/images/modelo-premium.jpg",
    size: "85m²",
    bedrooms: 3,
    bathrooms: 2,
    description: "Vista completa del conjunto residencial con áreas verdes y espacios al aire libre.",
  },
]

export function ModelsSection() {
  return (
    <section id="modelos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nuestros modelos de casas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Elegí el modelo que mejor se adapte a las necesidades de tu familia
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {models.map((model) => (
            <Card key={model.name} className="overflow-hidden border-gray-200 hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src={model.image || "/placeholder.svg"}
                  alt={model.name}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{model.name}</h3>
                
                <div className="flex items-center gap-4 mb-4 text-gray-600">
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" />
                    <span className="text-sm">{model.size}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    <span className="text-sm">{model.bedrooms}dorm</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    <span className="text-sm">{model.bathrooms}baño</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{model.description}</p>
                
                <Button className="w-full bg-amber-700 hover:bg-amber-800 text-white">
                  Consultar Precio
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
