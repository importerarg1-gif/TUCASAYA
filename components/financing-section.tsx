import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, BadgePercent, FileCheck } from "lucide-react"

const financingFeatures = [
  {
    icon: Building2,
    title: "Banco Hipotecario",
    description: "Alianza estratégica con el Banco Hipotecario para facilitar el acceso al crédito hipotecario a familias de todo el país.",
  },
  {
    icon: BadgePercent,
    title: "100% Financiado",
    description: "No necesitás anticipo. Financiamos el 100% del valor de tu casa modular con cuotas accesibles.",
  },
  {
    icon: FileCheck,
    title: "Requisitos simples",
    description: "Te ayudamos con toda la documentación necesaria para la aprobación de tu crédito hipotecario.",
  },
]

export function FinancingSection() {
  return (
    <section id="financiamiento" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Financiamiento accesible
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Trabajamos con el Banco Hipotecario para que puedas acceder a tu casa propia con cuotas más bajas que un alquiler
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Features */}
          <div className="space-y-6">
            {financingFeatures.map((feature) => (
              <Card key={feature.title} className="border-gray-200">
                <CardContent className="p-6 flex gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Calculator Card */}
          <Card className="border-amber-200 bg-amber-50/50">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Simulá tu cuota</h3>
              <p className="text-gray-600 text-sm mb-6">
                Ejemplo de financiamiento para una casa de $XX.XXX.XXX
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center py-3 border-b border-amber-200">
                  <span className="text-gray-600">Valor de la casa</span>
                  <span className="font-semibold text-gray-900">$XX.XXX.XXX</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-amber-200">
                  <span className="text-gray-600">Anticipo</span>
                  <span className="font-semibold text-gray-900">$0</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-amber-200">
                  <span className="text-gray-600">Plazo</span>
                  <span className="font-semibold text-gray-900">72 cuotas</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 mb-6">
                <div className="text-sm text-gray-500 mb-1">Cuota mensual estimada</div>
                <div className="text-3xl font-bold text-amber-700">$300.000</div>
                <div className="text-sm text-gray-500">
                  Menos que un alquiler promedio de $350.000
                </div>
              </div>

              <Button className="w-full bg-amber-700 hover:bg-amber-800 text-white" size="lg">
                Solicitar Asesoramiento
              </Button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Los valores son estimativos y sujetos a aprobación crediticia
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
