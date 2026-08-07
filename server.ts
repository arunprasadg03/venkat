import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint: AI Travel Recommendations & Itinerary Generator
  app.post('/api/ai-travel', async (req, res) => {
    try {
      const { prompt, destination, style } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(200).json({
          recommendation: `Here is a custom VIP private jet itinerary for ${destination || 'your getaway'}:\n\n- Day 1: Tarmac departure via private FBO terminal. Direct Gulfstream G650ER flight with Michelin dining onboard.\n- Day 2: Private yacht charter and luxury suite check-in.\n- Day 3: Bespoke helicopter tour and VIP dining reservations.`
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are SkyElite's senior ultra-luxury private jet travel concierge. Provide a polished, high-end, 3-bullet private jet itinerary and travel recommendation for the user. Destination: "${destination || 'Maldives / Paris / Aspen'}", Style: "${style || 'Executive / Leisure'}". User Request: "${prompt || 'Suggest a weekend VIP private jet escape'}". Keep it concise, elegant, and focused on private aviation perks, executive terminals, and luxury amenities.`
      });

      return res.json({
        recommendation: response.text || 'VIP Travel Itinerary created successfully.'
      });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      return res.status(500).json({ error: error.message || 'Failed to generate travel recommendations.' });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'SkyElite Backend' });
  });

  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SkyElite Full-Stack Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
