'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { formatearGuaranies } from '@/lib/validations'
import type { Producto } from '@/types'

export default function ProductosPage() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProductos()
  }, [])

  async function loadProductos() {
    try {
      const { data } = await supabase.from('productos').select('*').order('descripcion')
      setProductos(data || [])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Productos y Servicios</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          + Nuevo Producto
        </button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Código</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Descripción</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Precio</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">IVA</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td className="px-6 py-4 text-sm font-medium">{producto.codigo}</td>
                <td className="px-6 py-4 text-sm">{producto.descripcion}</td>
                <td className="px-6 py-4 text-sm">{formatearGuaranies(producto.precio_iva_incluido || 0)}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-800">
                    {producto.tipo_iva}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-blue-600 hover:text-blue-900">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
