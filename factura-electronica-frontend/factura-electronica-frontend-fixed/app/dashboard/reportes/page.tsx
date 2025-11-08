'use client'

export default function ReportesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Reportes y Analytics</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Libro de Ventas IVA</h3>
          <p className="text-gray-600 mb-4">Genera el reporte oficial de ventas con IVA para la SET</p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Generar Reporte
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Facturas por Período</h3>
          <p className="text-gray-600 mb-4">Listado de facturas emitidas en un rango de fechas</p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Generar Reporte
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Clientes Top</h3>
          <p className="text-gray-600 mb-4">Ranking de clientes por volumen de facturación</p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Generar Reporte
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Estado SIFEN</h3>
          <p className="text-gray-600 mb-4">Resumen de documentos enviados y procesados por SIFEN</p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Generar Reporte
          </button>
        </div>
      </div>
    </div>
  )
}
