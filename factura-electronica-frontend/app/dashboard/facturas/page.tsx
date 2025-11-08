'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { formatearGuaranies } from '@/lib/validations'
import type { Factura } from '@/types'

export default function FacturasPage() {
  const [facturas, setFacturas] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFacturas()
  }, [])

  async function loadFacturas() {
    try {
      const { data } = await supabase
        .from('facturas')
        .select('*, cliente:clientes(razon_social)')
        .order('created_at', { ascending: false })
      setFacturas(data || [])
    } finally {
      setLoading(false)
    }
  }

  const getEstadoBadge = (estado: string) => {
    const colors = {
      borrador: 'bg-gray-100 text-gray-800',
      enviado: 'bg-blue-100 text-blue-800',
      aprobado: 'bg-green-100 text-green-800',
      rechazado: 'bg-red-100 text-red-800',
    }
    return colors[estado as keyof typeof colors] || 'bg-gray-100'
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Facturas Electrónicas</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          + Nueva Factura
        </button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Número</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {facturas.map((factura) => (
              <tr key={factura.id}>
                <td className="px-6 py-4 text-sm font-medium">{factura.numero_factura}</td>
                <td className="px-6 py-4 text-sm">{factura.cliente?.razon_social}</td>
                <td className="px-6 py-4 text-sm">{new Date(factura.fecha_factura).toLocaleDateString('es-PY')}</td>
                <td className="px-6 py-4 text-sm font-medium">{formatearGuaranies(factura.total)}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 text-xs rounded ${getEstadoBadge(factura.estado)}`}>
                    {factura.estado.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-blue-600 hover:text-blue-900">Ver</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
