const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;
const API_KEY = process.env.GEMINI_API_KEY;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('chat', { userMsg: null, aiResponse: null });
});

app.post('/chat', async (req, res) => {
    const userMsg = req.body.message;
    // Daftar model untuk fallback
    const models = [
        'gemini-1.5-flash',
        'gemini-1.5-flash-latest',
        'gemini-pro'
    ];

    let aiResponse = null;

    console.log(`--- Mencari Model Aktif untuk: "${userMsg}" ---`);

    for (const model of models) {
        try {
            console.log(`Mencoba: ${model}...`);
            const response = await axios.post(
                `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`, 
                { contents: [{ parts: [{ text: userMsg }] }] },
                { timeout: 10000 }
            );

            if (response.data.candidates && response.data.candidates[0].content) {
                aiResponse = response.data.candidates[0].content.parts[0].text;
                console.log(`✅ BERHASIL: ${model}`);
                break; 
            }
        } catch (error) {
            console.log(`❌ GAGAL ${model}: ${error.message}`);
        }
    }

    if (aiResponse) {
        res.render('chat', { userMsg, aiResponse });
    } else {
        // Tampilan pesan error professional sesuai screenshot lu
        res.render('chat', { 
            userMsg, 
            aiResponse: "(Error 404)" 
        });
    }
});

app.listen(PORT, () => console.log(`Chatbot running on http://localhost:${PORT}`));