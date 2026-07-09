import axios from 'axios';

// Apunta al Gateway y enruta hacia el servicio analitica/público
const API_URL = 'http://localhost:8080/api/analitica/transparencia/documentos/';

export const transparenciaService = {
    getDocuments: async () => {
        const response = await axios.get(API_URL);
        return response.data;
    },

    uploadDocument: async (formData) => {
        const response = await axios.post(API_URL, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    deleteDocument: async (id) => {
        await axios.delete(`${API_URL}${id}/`);
    }
};