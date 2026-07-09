import axios from 'axios';

// Apunta al Gateway y enruta hacia el servicio analitica/público
const API_URL = 'http://localhost:8080/api/analitica/cms/posts/';

export const postService = {
  getPublicaciones: async () => {
    const response = await axios.get(`${API_URL}por_tipo/`, { params: { tipo: 'publicacion' } });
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