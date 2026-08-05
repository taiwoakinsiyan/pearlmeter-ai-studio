import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini
  let ai: GoogleGenAI | null = null;
  const getGemini = () => {
    if (!ai) {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY is missing');
      }
      ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
    return ai;
  };

  // API Routes
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      const aiClient = getGemini();

      const systemPrompt = `You are a helpful customer support representative for Pearlmeter, a teeth whitening shade tracker application.
About Pearlmeter:
- Pearlmeter turns your phone into a dental-grade shade scanner.
- It tracks whitening progress with clinical precision using an AI algorithm that normalizes bathroom lighting.
- The app requires you to hold a standard reference card in frame for the most accurate baseline reading.
- Cost: $9.99/month, with a 14-day money-back guarantee. Users can cancel anytime.
- Main benefits: Stop wasting money on ineffective products. If your shade flatlines, Pearlmeter recommends products that worked for users who started at your exact shade.
- Over 100 creators are testing and using it.
- There is no physical product besides an optional calibration card you can order through the app for the cost of shipping.

Answer the user's questions clearly, concisely, and in a friendly, helpful tone. Keep responses relatively short as they appear in a small chat widget.`;

      // Format history for Gemini chat if needed, but for simplicity we can just pass everything in one prompt
      let chatHistory = "Previous conversation:\n";
      if (history && Array.isArray(history)) {
        history.forEach((msg: any) => {
          chatHistory += `${msg.sender === 'user' ? 'User' : 'Pearlmeter Support'}: ${msg.text}\n`;
        });
      }

      const prompt = `${systemPrompt}\n\n${chatHistory}\nUser: ${message}\nPearlmeter Support:`;

      const response = await aiClient.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error('Error generating chat response:', error);
      res.status(500).json({ error: error.message || 'Failed to generate response.' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Express 4 wildcard
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
