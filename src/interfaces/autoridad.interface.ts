// Estructura de Autoridad
export interface Autoridad {
  id: string;
  nombres: string;
  apellidos: string;
  titulo_autoridad: string; 
  nombre_completo: string;  
  cargo: string;            
  cargo_display: string;    
  email: string;
  foto_url: string;
  orden: number;            // Jerarquía
  activo: boolean;
}

// Estructura de la RESPUESTA completa del servidor con paginación
export interface AutoridadResponse {
  count: number;
  next?: string | null;
  previous?: string | null;
  results: Autoridad[];
}