import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add JWT token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export interface User {
    email: string;
    full_name?: string;
}

export interface Report {
    id: number;
    title: string;
    file_path: string;
    status: string;
    simplified_text?: string;
    original_text?: string;
    anomalies?: string; // JSON string
    created_at: string;
    language: string;
}

export const auth = {
    login: async (email: string, password: string) => {
        const formData = new FormData();
        formData.append('username', email); // OAuth2 expects 'username'
        formData.append('password', password);
        const response = await api.post('/auth/login', formData, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
        return response.data;
    },
    register: async (email: string, password: string, fullName: string) => {
        const response = await api.post('/auth/register', { email, password, full_name: fullName });
        return response.data;
    },
    logout: () => {
        localStorage.removeItem('token');
    }
};

export const reports = {
    upload: async (file: File, language: string) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('language', language);
        const response = await api.post('/report/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },
    getHistory: async () => {
        const response = await api.get('/report/history');
        return response.data;
    },
    getById: async (id: number) => {
        const response = await api.get(`/report/${id}`);
        return response.data;
    }
};

export default api;
