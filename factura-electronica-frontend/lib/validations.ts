/**
 * Validar RUC paraguayo con dígito verificador
 * Algoritmo oficial de validación SET Paraguay
 */
export function validarRucParaguay(ruc: string, dv: number): boolean {
  const pesos = [2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7]
  const numeros = ruc.split('').map(Number)
  
  if (numeros.length !== ruc.length || numeros.some(isNaN)) {
    return false
  }
  
  const suma = pesos.reduce((acc, peso, i) => {
    return acc + (peso * (numeros[i] || 0))
  }, 0)
  
  const resultado = 11 - (suma % 11)
  const dvCalculado = resultado === 10 || resultado === 11 ? 0 : resultado
  
  return dvCalculado === dv
}

/**
 * Generar Código de Control (CDC) de 44 dígitos
 * Formato oficial SIFEN Paraguay
 */
export function generarCDC(params: {
  ruc: string
  fecha: string // YYYYMMDD
  tipoDoc: string
  puntoVenta: number
  numero: number
}): string {
  const { ruc, fecha, tipoDoc, puntoVenta, numero } = params
  
  // Remover guión del RUC
  const rucLimpio = ruc.replace('-', '')
  
  // Formatear fecha (YYYYMMDD)
  const fechaFormateada = fecha.replace(/-/g, '')
  
  // Formatear tipo documento (2 dígitos)
  const tipoDocPadded = tipoDoc.padStart(2, '0')
  
  // Formatear punto de venta (5 dígitos)
  const puntoVentaPadded = puntoVenta.toString().padStart(5, '0')
  
  // Formatear número de factura (8 dígitos)
  const numeroPadded = numero.toString().padStart(8, '0')
  
  // Base del CDC (sin DV)
  const base = `${rucLimpio}${fechaFormateada}${tipoDocPadded}${puntoVentaPadded}${numeroPadded}`
  
  // Generar dígito verificador Base 11
  const dv = generarDigitoVerificadorBase11(base)
  
  // CDC completo (44 dígitos)
  return base + dv
}

/**
 * Generar dígito verificador Base 11
 */
function generarDigitoVerificadorBase11(cadena: string): string {
  const pesos = [2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 7, 2]
  
  const numeros = cadena.split('').map(Number)
  const suma = numeros.reduce((acc, num, i) => acc + (num * pesos[i]), 0)
  
  const resto = suma % 11
  const dv = resto === 0 || resto === 1 ? 0 : 11 - resto
  
  return dv.toString()
}

/**
 * Calcular IVA según tipo
 */
export function calcularIVA(monto: number, tipoIva: '10%' | '5%' | 'exento'): number {
  switch (tipoIva) {
    case '10%':
      return monto * 0.10
    case '5%':
      return monto * 0.05
    case 'exento':
      return 0
    default:
      return 0
  }
}

/**
 * Formatear moneda paraguaya (Guaraníes)
 */
export function formatearGuaranies(monto: number): string {
  return new Intl.NumberFormat('es-PY', {
    style: 'currency',
    currency: 'PYG',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(monto)
}

/**
 * Formatear RUC con DV
 */
export function formatearRUC(ruc: string, dv: number): string {
  return `${ruc}-${dv}`
}

/**
 * Validar CDC de 44 dígitos
 */
export function validarCDC(cdc: string): boolean {
  if (cdc.length !== 44) return false
  
  const base = cdc.substring(0, 43)
  const dvRecibido = cdc.substring(43, 44)
  const dvCalculado = generarDigitoVerificadorBase11(base)
  
  return dvRecibido === dvCalculado
}
