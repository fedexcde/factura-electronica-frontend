'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Timbrado } from '@/types'

export default function TimbradosPage() {
  const [timbrados, setTimbrados] = useState<Timbrado[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTimbrados()
  }, [])

  async function loadTimbrados() {
    try {
      const { data } = await supabase.from('timbrados').select('*').order('fecha_vencimiento')
      setTimbrados(data || [])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Timbrados Electrónicos</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          + Nuevo Timbrado
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {timbrados.map((timbrado) => (
          <div key={timbrado.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold">Timbrado {timbrado.numero_timbrado}</h3>
              <span className={`px-2 py-1 text-xs rounded ${
                timbrado.estado === 'activo' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {timbrado.estado.toUpperCase()}
              </span>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Punto de Venta: <span className="font-medium">{timbrado.punto_venta}</span></p>
              <p>Rango: <span className="font-medium">{timbrado.desde_numero} - {timbrado.hasta_numero}</span></p>
              <p>Vencimiento: <span className="font-medium">{new Date(timbrado.fecha_vencimiento).toLocaleDateString('es-PY')}</span></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
