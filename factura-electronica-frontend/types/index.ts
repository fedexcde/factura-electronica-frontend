export interface Empresa {
  id: string;
  ruc: string;
  razon_social: string;
  direccion?: string;
  telefono?: string;
  email?: string;
  estado: 'activo' | 'inactivo';
  created_at: string;
}

export interface Cliente {
  id: string;
  empresa_id: string;
  ruc: string;
  dv: number;
  razon_social: string;
  direccion?: string;
  telefono?: string;
  email?: string;
  created_at: string;
}

export interface Producto {
  id: string;
  empresa_id: string;
  codigo: string;
  descripcion: string;
  precio_iva_incluido?: number;
  precio_iva_excluido?: number;
  tipo_iva: '10%' | '5%' | 'exento';
  unidad_medida: string;
  created_at: string;
}

export interface Timbrado {
  id: string;
  empresa_id: string;
  numero_timbrado: string;
  punto_venta: number;
  desde_numero: number;
  hasta_numero: number;
  fecha_vencimiento: string;
  estado: 'activo' | 'inactivo';
  created_at: string;
}

export interface Factura {
  id: string;
  empresa_id: string;
  cliente_id: string;
  timbrado_id: string;
  numero_factura: number;
  cdc?: string;
  xml_de?: string;
  estado: 'borrador' | 'enviado' | 'aprobado' | 'rechazado';
  fecha_factura: string;
  subtotal: number;
  iva: number;
  total: number;
  observaciones?: string;
  respuesta_sifen?: any;
  created_at: string;
}

export interface ItemFactura {
  id: string;
  factura_id: string;
  producto_id: string;
  cantidad: number;
  precio_unitario: number;
  descuento: number;
  subtotal: number;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  role: 'contador' | 'empresa';
  empresa_id?: string;
}
