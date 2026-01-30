import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="inicio" className="pt-24 pb-16 bg-gradient-to-b from-amber-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <Badge className="bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100">
              Financiamiento 100% aprobado
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Tu casa propia en
              <span className="text-amber-700 block">menos de 60 días</span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-xl">
              Casas modulares de calidad con financiamiento del 100% a través del Banco Hipotecario. Cuotas más bajas que un alquiler. Hacé realidad tu sueño de la casa propia.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-amber-700 hover:bg-amber-800 text-white">
                Consultar Disponibilidad
              </Button>
              <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                Ver Modelos
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-700">60</div>
                <div className="text-sm text-gray-500">días de entrega</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-700">100%</div>
                <div className="text-sm text-gray-500">financiado</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-700">100+</div>
                <div className="text-sm text-gray-500">Vendidas</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image and Price Card */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/casa-hero.jpg"
                alt="Casa modular TuCasaYa con jardín"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
              
              {/* Price Card Overlay */}
              <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg p-4">
                <div className="text-sm text-gray-500">Cuota mensual desde</div>
                <div className="text-2xl font-bold text-amber-700">$300.000</div>
                <div className="text-xs text-gray-400">Menos que un alquiler</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
