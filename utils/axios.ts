import axios from "axios";
import {BACKEND_URL} from '@env';
import {AuthStorage} from "../services/keycloak/auth-storage";

export const api = axios.create({
    baseURL: `${getBackendUrl(BACKEND_URL) }`,
});

console.log('Includes localhost:', BACKEND_URL.includes('localhost'));
console.log('Backend URL:', getBackendUrl(BACKEND_URL));

// Attach bearer token to every request
api.interceptors.request.use(
    async (config) => {
        const token = await AuthStorage.getAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;        }
        return config;
    },
    (error) => Promise.reject(error)
);

function getBackendUrl(baseUrl: string): string {
    return baseUrl.replace('localhost', '10.0.2.2');
}