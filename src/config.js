// Settings come from Vite environment variables (see .env.example).
// VITE_API_URL: address of the Talkfy backend (login, register, saved history).
// Translation has no key here: the browser calls /api/translate, and the Gemini
// key stays in the serverless function's GEMINI_API_KEY environment variable.
export const API_URL = import.meta.env.VITE_API_URL || "";
