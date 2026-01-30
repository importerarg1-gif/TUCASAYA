const steps = [
  {
    number: "01",
    title: "Consultá y elegí tu modelo",
    description: "Completá el formulario o contactanos. Te asesoramos sobre el modelo ideal para vos.",
  },
  {
    number: "02",
    title: "Solicitá el crédito hipotecario",
    description: "Te acompañamos en el proceso con el Banco Hipotecario. Financiamiento 100% sin anticipo.",
  },
  {
    number: "03",
    title: "Aprobación y producción",
    description: "Una vez aprobado el crédito, iniciamos la producción de tu casa modular.",
  },
  {
    number: "04",
    title: "Entrega en menos de 60 días",
    description: "Instalamos tu casa en el terreno y te entregamos las llaves. ¡A disfrutar tu hogar!",
  },
]

export function ProcessSection() {
  return (
    <section id="proceso" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Cómo funciona el proceso
          </h2>
          <p className="text-gray-600">
            En solo 4 pasos simples, podés tener tu casa propia
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-amber-200 -translate-x-1/2" />
              )}
              
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-700 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl relative z-10">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
