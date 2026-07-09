const GATEWAY_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const InteresadoService = {
  
  registrarInteresado: async (data) => {
    // Redirige a través del gateway al microservicio analitica
    const response = await fetch(`${GATEWAY_URL}/analitica/academico/interesado/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Error en el registro:", errorData);
      throw errorData;
    }

    return await response.json();
  },

  getInteresados: async () => {
    const token = localStorage.getItem('token');
    // Redirige a través del gateway al microservicio analitica
    const response = await fetch(`${GATEWAY_URL}/analitica/academico/interesados/`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    if (!response.ok) throw new Error('Error al obtener la lista de interesados');
    return await response.json();
  },

  marcarAtendido: async (id) => {
    const token = localStorage.getItem('token');
    // Redirige a través del gateway al microservicio analitica
    const response = await fetch(`${GATEWAY_URL}/analitica/academico/interesados/${id}/marcar_atendido/`, {
      method: 'PATCH', 
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    if (!response.ok) throw new Error('No se pudo actualizar el estado del interesado');
    return await response.json();
  }
};