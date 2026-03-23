import axios from "axios";
import {BACKEND_URL} from '@env';
import {AuthStorage} from "../services/keycloak/auth-storage";
import {Platform} from "react-native";

export const api = axios.create({
    baseURL: `${(BACKEND_URL) }`,
});

console.log('Backend URL:', BACKEND_URL);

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