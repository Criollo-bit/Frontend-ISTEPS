// @ts-nocheck
import axios from 'axios';


const BASE_URL = 'http://127.0.0.1:8080/api/analitica';

export const AutoridadesService = {
  
  getAll: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/instituto/autoridades/`);
      if (response.data && response.data.results) return response.data.results;
      if (Array.isArray(response.data)) return response.data;
      return [];
    } catch (error) {
      console.error("Error detallado en getAll:", error.response || error);
      throw error;
    }
  },

  getById: async (id) => {
    const response = await axios.get(`${BASE_URL}/instituto/autoridades/${id}/`);
    return response.data;
  },

  update: async (id, data, file = null) => {
    const formData = new FormData();
    
    if (data.nombres) formData.append('nombres', data.nombres);
    if (data.apellidos) formData.append('apellidos', data.apellidos);
    
    const biografia = data.biografia || data.bio;
    if (biografia) formData.append('biografia', biografia);
    
    const cargo = data.cargo || data.role_code;
    if (cargo) formData.append('cargo', cargo);
    
    if (file) {
      formData.append('foto', file);
    }

    const token = localStorage.getItem('token');
    
    return axios.patch(`${BASE_URL}/instituto/autoridades/${id}/`, formData, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data' 
      }
    });
  }
};