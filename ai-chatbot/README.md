# AI Chatbot - Gemini AI

Chatbot sederhana menggunakan Express.js dan Google Gemini AI.

## Fitur
- Integrasi API Gemini menggunakan library @google/generative-ai atau Axios.
- Logic fallback otomatis untuk mencoba berbagai model (Flash, Pro) jika terjadi kendala pada salah satu endpoint.
- Penanganan error 404 yang informatif bagi pengguna.

## Cara Menjalankan
1. Masuk ke folder: cd ai-chatbot
2. Install dependencies: npm install
3. Buat file .env dan masukkan API Key Anda:
   env
   GEMINI_API_KEY=KODE_API_KEY_ANDA