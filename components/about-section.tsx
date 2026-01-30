import Image from "next/image"
import { Target, Eye, Users } from "lucide-react"

const teamMembers = [
  {
    name: "Ignacio Gramajo",
    role: "Fundador e Importador",
    description: "Años de experiencia en el rubro de importación, entendiendo los costos y haciendo cada operación más rentable para nuestros clientes.",
    image: "/images/team-1.jpg",
  },
  {
    name: "Santiago Fernandez Madero",
    role: "Fundador - Construcción",
    description: "Encargado de construcción con amplia experiencia en armado de equipos y entendimiento exacto de cada material utilizado en nuestras viviendas.",
    image: "/images/team-2.jpg",
  },
  {
    name: "Santiago Zirolli",
    role: "Fundador - Ventas",
    description: "Encargado de ventas con muchos años en el rubro de Real Estate, especializado en construir relaciones duraderas y visualizar oportunidades a largo plazo.",
    image: "/images/team-3.jpg",
  },
]

export function AboutSection() {
  return (
    <section id="quienes-somos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Quienes Somos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Somos una empresa dedicada a hacer realidad el sueño de la casa propia con soluciones habitacionales modernas, accesibles y de calidad.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-amber-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Nuestra Misión</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Brindar soluciones habitacionales de calidad, accesibles y rápidas, permitiendo que más familias argentinas accedan a su casa propia con financiamiento flexible y entrega en tiempo récord.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-amber-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Nuestra Visión</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Ser la empresa líder en construcción modular en Argentina, reconocida por la calidad de nuestras viviendas, la satisfacción de nuestros clientes y nuestro compromiso con la innovación sustentable.
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="w-6 h-6 text-amber-700" />
            <h3 className="text-2xl font-bold text-gray-900">Nuestro Equipo</h3>
          </div>
          <p className="text-gray-600">Conocé a las personas detrás de TuCasaYa</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="aspect-square relative bg-gray-200">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h4 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-amber-700 font-medium text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
