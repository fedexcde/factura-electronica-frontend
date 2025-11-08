'use client'

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Configuración</h1>
      
      <div className="max-w-3xl">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold">Datos de la Empresa</h2>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">RUC</label>
              <input type="text" className="w-full px-3 py-2 border rounded" placeholder="80000000-0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Razón Social</label>
              <input type="text" className="w-full px-3 py-2 border rounded" placeholder="Mi Empresa S.A." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
              <input type="text" className="w-full px-3 py-2 border rounded" placeholder="Asunción, Paraguay" />
            </div>
            <div className="flex justify-end pt-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
