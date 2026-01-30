import { Card, CardContent } from "@/components/ui/card"
import { DollarSign, Clock, CreditCard, Home, Shield, CheckCircle } from "lucide-react"

const benefits = [
  {
    icon: DollarSign,
    title: "Cuotas más bajas que un alquiler",
    description: "Pagá menos que un alquiler y construí tu patrimonio. Financiamiento 100% sin anticipo.",
  },
  {
    icon: Clock,
    title: "Entrega en menos de 60 días",
    description: "Desde la aprobación del crédito hasta mudarte a tu casa nueva. Rapidez garantizada.",
  },
  {
    icon: CreditCard,
    title: "Financiamiento 100% aprobado",
    description: "Trabajamos con el Banco Hipotecario para facilitar tu acceso al crédito.",
  },
  {
    icon: Home,
    title: "Casas modulares de calidad",
    description: "Construcción moderna, eficiente y durable. Diseños funcionales para tu familia.",
  },
  {
    icon: Shield,
    title: "Garantía y respaldo",
    description: "Casas certificadas con garantía. Acompañamiento en todo el proceso.",
  },
  {
    icon: CheckCircle,
    title: "Proceso simple y rápido",
    description: "Te guiamos en cada paso: desde la consulta hasta la entrega de llaves.",
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Por qué elegir TuCasaYa
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hacemos que el sueño de la casa propia sea accesible para todas las familias argentinas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="border-gray-200 hover:border-amber-200 transition-colors">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-amber-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
