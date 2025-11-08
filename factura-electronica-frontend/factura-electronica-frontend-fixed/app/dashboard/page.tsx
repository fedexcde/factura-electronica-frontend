'use client'

import { useEffect, useState } from 'react'
import { getFacturas } from '@/lib/supabase'
import { formatearGuaranies } from '@/lib/validations'

export default function DashboardPage() {
  const [stats, setStats] = useState({
    facturasHoy: 0,
    facturasAprobadas: 0,
    facturasPendientes: 0,
    totalMes: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStats() {
      try {
        // Obtener todas las facturas
        const { data: facturas } = await getFacturas('') // TODO: Get from current user's empresa_id
        
        if (facturas) {
          const hoy = new Date().toISOString().split('T')[0]
          const inicioMes = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]
          
          const facturasHoy = facturas.filter(f => f.fecha_factura >= hoy).length
          const facturasAprobadas = facturas.filter(f => f.estado === 'aprobado').length
          const facturasPendientes = facturas.filter(f => f.estado === 'enviado').length
          const totalMes = facturas
            .filter(f => f.fecha_factura >= inicioMes && f.estado === 'aprobado')
            .reduce((sum, f) => sum + f.total, 0)

          setStats({
            facturasHoy,
            facturasAprobadas,
            facturasPendientes,
            totalMes,
          })
        }
      } catch (error) {
        console.error('Error loading stats:', error)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando estadísticas...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Facturas Hoy</h3>
            <span className="text-2xl">📝</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.facturasHoy}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Aprobadas</h3>
            <span className="text-2xl">✅</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{stats.facturasAprobadas}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Pendientes</h3>
            <span className="text-2xl">⏳</span>
          </div>
          <p className="text-3xl font-bold text-yellow-600">{stats.facturasPendientes}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total Mes</h3>
            <span className="text-2xl">💰</span>
          </div>
          <p className="text-2xl font-bold text-blue-600">{formatearGuaranies(stats.totalMes)}</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Actividad Reciente</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center py-3 border-b">
              <div className="flex-1">
                <p className="font-medium text-gray-900">Factura 001-001-0000123 aprobada</p>
                <p className="text-sm text-gray-600">Cliente: ABC S.A.</p>
              </div>
              <span className="text-sm text-gray-500">Hace 2 horas</span>
            </div>
            
            <div className="flex items-center py-3 border-b">
              <div className="flex-1">
                <p className="font-medium text-gray-900">Nuevo cliente registrado</p>
                <p className="text-sm text-gray-600">XYZ CORP - 80012345-7</p>
              </div>
              <span className="text-sm text-gray-500">Hace 4 horas</span>
            </div>
            
            <div className="flex items-center py-3">
              <div className="flex-1">
                <p className="font-medium text-gray-900">Producto actualizado</p>
                <p className="text-sm text-gray-600">Servicio de Consultoría</p>
              </div>
              <span className="text-sm text-gray-500">Ayer</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
