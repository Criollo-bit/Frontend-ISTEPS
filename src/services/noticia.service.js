import axios from 'axios';

// Apunta al Gateway y enruta hacia el servicio analitica/público
const API_URL = 'http://localhost:8080/api/analitica/cms/posts/';

export const noticiaService = {
  getNoticias: async (params = {}) => {
    const response = await axios.get(API_URL, { params: { ...params, tipo: 'noticia' } });
    return response.data;
  },

  getDestacada: async () => {
    const response = await axios.get(`${API_URL}destacados/`);
    return Array.isArray(response.data) ? response.data[0] : response.data.results?.[0];
  },

  getBySlug: async (slug) => {
    const response = await axios.get(`${API_URL}slug/${slug}/`);
    return response.data;
  },

  create: async (formData) => {
    const response = await axios.post(API_URL, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  delete: async (id) => {
    await axios.delete(`${API_URL}${id}/`);
  }
};