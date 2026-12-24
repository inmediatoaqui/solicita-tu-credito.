const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// 🔴 URL del Webhook de Discord
const WEBHOOK_URL = "https://discord.com/api/webhooks/1585130999308615690/dc7qSp7cCZ-N5m2oPxeE5PWQ5_MtBWFkGm6ZzyrgM82zOSHTWeEORT8ckE1T9BB5LSwQ";

app.use(express.json());

// Servir archivos estáticos (index.html, logo-bi.png, etc.) desde la misma carpeta
app.use(express.static(__dirname));

// Ruta que recibe el formulario y lo reenvía a Discord
app.post('/send-discord', async (req, res) => {
    try {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });

        if (response.ok) {
            res.status(200).json({ ok: true, message: "Enviado a Discord" });
        } else {
            const text = await response.text();
            res.status(response.status).json({ ok: false, error: text });
        }
    } catch (err) {
        console.error("Error al reenviar:", err);
        res.status(500).json({ ok: false, error: err.message });
    }
});

// Ruta principal que sirve el HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📡 Webhook configurado: ${WEBHOOK_URL.substring(0, 50)}...`);
});