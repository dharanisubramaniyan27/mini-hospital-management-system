import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const authService = {
    login: (credentials) => api.post('/auth/login', credentials),
};

export const patientService = {
    getAll: () => api.get('/patients'),
    getById: (id) => api.get(`/patients/${id}`),
    save: (patient) => api.post('/patients', patient),
    delete: (id) => api.delete(`/patients/${id}`),
};

export const doctorService = {
    getAll: () => api.get('/doctors'),
    getById: (id) => api.get(`/doctors/${id}`),
    save: (doctor) => api.post('/doctors', doctor),
};

export const appointmentService = {
    getAll: () => api.get('/appointments'),
    save: (appointment) => api.post('/appointments', appointment),
    delete: (id) => api.delete(`/appointments/${id}`),
};

export const billingService = {
    getAll: () => api.get('/billing'),
    save: (bill) => api.post('/billing', bill),
    getById: (id) => api.get(`/billing/${id}`),
};

export default api;
