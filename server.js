const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Chat endpoint (using Ollama local model)
app.post('/chat', async (req, res) => {
    try {
        const { message } = req.body;

        const response = await axios.post('http://localhost:11434/api/chat', {
            model: "llama3",
            messages: [{ role: "user", content: message }],
            stream: false
        });

        res.json({ reply: response.data.message.content });
    } catch (error) {
        console.error('Chat error:', error.message);
        res.status(500).json({ error: 'Failed to get chat response' });
    }
});

// Image generation endpoint (using Ollama for images)
app.post('/generate-image', async (req, res) => {
    try {
        const { prompt } = req.body;

        const response = await axios.post('http://localhost:11434/api/generate', {
            model: "llava",
            prompt: prompt,
            stream: false
        });

        // Extract image URL or base64 data from response
        const imageUrl = response.data.url || response.data.image;
        res.json({ imageUrl });
    } catch (error) {
        console.error('Image generation error:', error.message);
        res.status(500).json({ error: 'Failed to generate image' });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'AI Server is running' });
});

app.listen(port, () => {
    console.log(`AI Server running at http://localhost:${port}`);
    console.log('Endpoints available:');
    console.log('- POST /chat - For chat functionality');
    console.log('- POST /generate-image - For image generation');
    console.log('- GET /health - Health check');
});