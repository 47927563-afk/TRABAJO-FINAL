import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api', // Reemplazar más adelante con la URL real de la API de la universidad
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor útil para reportar errores de conexión en consola durante el desarrollo
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('❌ Error en la petición HTTP:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default apiClient;