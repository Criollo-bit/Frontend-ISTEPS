// @ts-nocheck
import axios from 'axios';

// Apunta al Gateway y mapea al servicio analitica
const BASE_URL = 'http://127.0.0.1:8080/api/analitica';

export const OfertaService = {
  getAll: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/academico/programas/`);
      if (response.data && response.data.results) return response.data.results;
      if (Array.isArray(response.data)) return response.data;
      return [];
    } catch (error) {
      console.error("Error de conexión con el catálogo académico:", error);
      return [];
    }
  },

  getById: async (id) => {
    try {
      const response = await axios.get(`${BASE_URL}/academico/programas/${id}/`);
      return response.data; 
    } catch (error) {
      console.error("Error obteniendo los detalles de la carrera:", error);
      return null;
    }
  },

  registrarClick: async (nombreCarrera) => {
    try {
      await axios.post(`${BASE_URL}/analitica/eventos/`, {
        tipo_evento: "click",
        url: window.location.href, 
        elemento_html: `Clic en carrera: ${nombreCarrera}` 
      });
    } catch (error) {
      console.error("Error registrando métrica de click:", error);
    }
  },

  registrarInteresado: async (payload) => {
    return await axios.post(`${BASE_URL}/academico/interesado/`, payload);
  }
};