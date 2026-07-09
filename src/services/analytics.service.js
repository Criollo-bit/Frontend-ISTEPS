import axios from 'axios'; 

const GATEWAY_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const AnalyticsService = {
  
  trackEvent: async (tipo, url, elemento = '') => {
    try {
      const token = localStorage.getItem('token');
      // Redirige al microservicio de analitica
      const endpoint = `${GATEWAY_URL}/analitica/analitica/eventos/`;

      const absoluteUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;

      const headers = {
        'Content-Type': 'application/json',
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const payload = {
        tipo_evento: tipo.toLowerCase(),
        url: absoluteUrl,
        elemento_html: elemento || 'N/A'
      };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorDetail = await response.json();
        console.error("Detalle del error 400:", errorDetail);
      } else {
        print(`✅ Evento ${tipo} registrado`);
      }

    } catch (error) {
      console.warn("Analytics: Error de conexión", error.message);
    }
  },

  getDashboardData: async (params = {}) => {
    try {
      const token = localStorage.getItem('token');
      const query = new URLSearchParams(params).toString();
      // Redirige al microservicio de analitica
      const endpoint = `${GATEWAY_URL}/analitica/analitica/dashboard/${query ? `?${query}` : ''}`;
      
      const response = await fetch(endpoint, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) throw new Error('Error en dashboard');
      return await response.json();
    } catch (error) {
      console.error("Error cargando métricas:", error);
      throw error;
    }
  },

  getInteresados: async () => {
    try {
      const token = localStorage.getItem('token');
      // Redirige al microservicio de analitica (captación pública)
      const endpoint = `${GATEWAY_URL}/analitica/academico/interesados/`;
      
      const response = await fetch(endpoint, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) throw new Error('Error al obtener interesados');
      return await response.json();
    } catch (error) {
      console.error("Error en service interesados:", error);
      throw error;
    }
  },

  getAuditLogs: async (page = 1, filters = {}) => {
    try {
      const token = localStorage.getItem('token');
      const query = new URLSearchParams({ page, ...filters }).toString();
      // Redirige al microservicio de estudiantes (módulo de logs/seguridad privado)
      const endpoint = `${GATEWAY_URL}/estudiantes/seguridad/logs/?${query}`;
      
      const response = await fetch(endpoint, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) throw new Error('Error en logs');
      return await response.json();
    } catch (error) {
      console.error("Error cargando logs:", error);
      throw error;
    }
  },

  generateReport: async (reportData) => {
    try {
      const token = localStorage.getItem('token');
      // Redirige al microservicio de estudiantes
      const response = await fetch(`${GATEWAY_URL}/estudiantes/reportes/generar/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(reportData)
      });
      return await response.json();
    } catch (error) {
      console.error("Error al solicitar reporte:", error);
      throw error;
    }
  },

  getReportsHistory: async (params = {}) => {
    try {
      const token = localStorage.getItem('token');
      const query = new URLSearchParams(params).toString();
      // Redirige al microservicio de estudiantes
      const response = await fetch(`${GATEWAY_URL}/estudiantes/reportes/historia/?${query}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return await response.json();
    } catch (error) {
      console.error("Error cargando historial:", error);
      throw error;
    }
  },

  exportToFormat: async (reportId, formato = 'pdf') => {
    try {
      const token = localStorage.getItem('token');
      // Redirige al microservicio de estudiantes
      const response = await fetch(`${GATEWAY_URL}/estudiantes/reportes/${reportId}/exportar/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ formato })
      });
      return await response.json();
    } catch (error) {
      console.error("Error al exportar:", error);
      throw error;
    }
  }
};