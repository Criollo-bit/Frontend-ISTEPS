import axios from 'axios';

// 1. Leemos la URL del entorno (Apunta directamente al Gateway en puerto 8080)
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// 2. Creamos la instancia "Singleton"
export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000, // 15 segundos máximo Seguridad contra ataques DOS o lag
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// INTERCEPTOR DE REQUEST (SALIDA)
apiClient.interceptors.request.use( 
  (config) => {
    const token = localStorage.getItem('token'); 
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`; 
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// INTERCEPTOR DE RESPONSE (ENTRADA)
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (!error.response) {
      console.error("🚨 ERROR CRÍTICO: No hay conexión con el API Gateway.");
      return Promise.reject(new Error("Error de conexión con el servidor."));
    }

    const status = error.response.status;

    switch (status) {
      case 401: // Unauthorized
        console.warn("Sesión expirada o inválida.");
        localStorage.removeItem('token');
        break;
      
      case 403: // Forbidden
        console.error("Acceso Denegado: No tienes permisos para esto.");
        break;
        
      case 500: // Server Error
        console.error("Error del Servidor Centralizado.");
        break;
        
      default:
        console.error(`Error desconocido: ${status}`);
    }

    return Promise.reject(error);
  }
);