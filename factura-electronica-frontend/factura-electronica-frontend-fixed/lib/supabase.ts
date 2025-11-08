import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Auth helpers
export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

export async function signUp(email: string, password: string, metadata?: any) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata,
    },
  })
  return { data, error }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// Database helpers
export async function getEmpresas() {
  const { data, error } = await supabase
    .from('empresas')
    .select('*')
    .eq('estado', 'activo')
    .order('razon_social')
  
  return { data, error }
}

export async function getClientes(empresaId: string) {
  const { data, error } = await supabase
    .from('clientes')
    .select('*')
    .eq('empresa_id', empresaId)
    .order('razon_social')
  
  return { data, error }
}

export async function getProductos(empresaId: string) {
  const { data, error } = await supabase
    .from('productos')
    .select('*')
    .eq('empresa_id', empresaId)
    .order('descripcion')
  
  return { data, error }
}

export async function getTimbrados(empresaId: string) {
  const { data, error } = await supabase
    .from('timbrados')
    .select('*')
    .eq('empresa_id', empresaId)
    .eq('estado', 'activo')
    .order('fecha_vencimiento')
  
  return { data, error }
}

export async function getFacturas(empresaId: string) {
  const { data, error } = await supabase
    .from('facturas')
    .select(`
      *,
      cliente:clientes(*),
      timbrado:timbrados(*)
    `)
    .eq('empresa_id', empresaId)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

// Edge Functions helpers
export async function validarRUC(ruc: string, dv: number) {
  const { data, error } = await supabase.functions.invoke('validar-ruc', {
    body: { ruc, dv }
  })
  return { data, error }
}

export async function generarCDC(params: {
  ruc: string
  fecha: string
  tipoDoc: string
  puntoVenta: number
  numero: number
}) {
  const { data, error } = await supabase.functions.invoke('generar-cdc', {
    body: params
  })
  return { data, error }
}

export async function crearFacturaCompleta(params: {
  empresa_id: string
  cliente_id: string
  timbrado_id: string
  items: any[]
  condicion_venta?: string
  observaciones?: string
}) {
  const { data, error } = await supabase.functions.invoke('facturacion-completa', {
    body: params
  })
  return { data, error }
}

export async function enviarFacturaASIFEN(xml: string, cdc: string, ambiente: string = 'prueba') {
  const { data, error } = await supabase.functions.invoke('enviar-sifen', {
    body: { xml, cdc, ambiente }
  })
  return { data, error }
}
