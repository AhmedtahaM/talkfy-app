// Settings come from Vite environment variables (see .env.example).
// VITE_API_URL: address of the Talkfy backend (see .env.example for the local development value).
// VITE_GOOGLE_API_KEY: Google Generative Language API key used for translation.
export const API_URL = import.meta.env.VITE_API_URL || "";
export const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || "";
