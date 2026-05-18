'use client'

import { useState, useEffect } from 'react'

const productos = [
  { id: 1, nombre: 'Camiseta Básica',   precio: 19.99, categoria: 'Ropa' },
  { id: 2, nombre: 'Zapatillas Running', precio: 89.99, categoria: 'Calzado' },
  { id: 3, nombre: 'Mochila 30L',        precio: 45.00, categoria: 'Accesorios' },
  { id: 4, nombre: 'Pantalón Slim',      precio: 34.99, categoria: 'Ropa' },
  { id: 5, nombre: 'Botas de Cuero',     precio: 120.00, categoria: 'Calzado' },
  { id: 6, nombre: 'Gorra Deportiva',    precio: 14.99, categoria: 'Accesorios' },
  { id: 7, nombre: 'Chaqueta Polar',     precio: 59.99, categoria: 'Ropa' },
  { id: 8, nombre: 'Sandalias Verano',   precio: 29.99, categoria: 'Calzado' },
]

const categorias = ['Todas', 'Ropa', 'Calzado', 'Accesorios']

export default function TareaPage() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todas')

  useEffect(() => {
    document.title = `Productos: ${categoriaActiva}`
  }, [categoriaActiva])

  const productosFiltrados =
    categoriaActiva === 'Todas'
      ? productos
      : productos.filter((producto) => producto.categoria === categoriaActiva)

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Lista de Productos</h1>
      <p className="text-gray-500 mb-6">Filtra por categoría usando los botones</p>

      {/* Botones de filtro */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {categorias.map(cat => (
          <button
            key={cat}
            onClick={() => setCategoriaActiva(cat)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              categoriaActiva === cat
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {productosFiltrados.map(producto => (
          <div
            key={producto.id}
            className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-2 hover:shadow-md transition-shadow"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-500">
              {producto.categoria}
            </span>
            <h2 className="text-lg font-bold text-gray-800">{producto.nombre}</h2>
            <p className="text-gray-500 text-sm mt-auto">
              ${producto.precio.toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {productosFiltrados.length === 0 && (
        <p className="text-center text-gray-400 mt-12">No hay productos en esta categoría.</p>
      )}
    </main>
  )
}
