"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-amber-700 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
            <span className="font-bold text-xl text-gray-900">TuCasaYa</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#modelos" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
              Modelos
            </a>
            <a href="#beneficios" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
              Beneficios
            </a>
            <a href="#proceso" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
              Proceso
            </a>
            <a href="#financiamiento" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
              Financiamiento
            </a>
            <a href="#contacto" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
              Contacto
            </a>
            <a href="#quienes-somos" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
              Quienes Somos
            </a>
          </nav>

          <div className="hidden md:block">
            <Button className="bg-amber-700 hover:bg-amber-800 text-white">
              Consultar Ahora
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4">
              <a href="#modelos" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Modelos</a>
              <a href="#beneficios" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Beneficios</a>
              <a href="#proceso" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Proceso</a>
              <a href="#financiamiento" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Financiamiento</a>
              <a href="#contacto" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Contacto</a>
              <a href="#quienes-somos" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Quienes Somos</a>
              <Button className="bg-amber-700 hover:bg-amber-800 text-white w-full mt-2">
                Consultar Ahora
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
