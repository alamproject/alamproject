import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "AlamatKu API running smoothly" });
});

// API: Generate AI Address using Gemini
app.post("/api/generate-address", async (req, res) => {
  try {
    const { prompt, countryCode = 'ID' } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY environment variable is not configured." });
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `You are a hyper-realistic street address and contact identity generator exclusively for Indonesia.
Your task is to generate realistic, formatted Indonesian street address data matching the user prompt.
For Indonesia: include authentic street (Jl.), RT/RW (e.g. RT 003 / RW 005), Kelurahan, Kecamatan, Kota/Kabupaten, Provinsi, Kode Pos, and Landmark/Patokan.
Include accurate latitude and longitude coordinates within Indonesia (lat around -10 to 5, lng around 95 to 141).
Output MUST strictly follow the JSON schema provided.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt || `Generate a complete realistic ${countryCode} street address with name, phone, and detailed location components.`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            gender: { type: Type.STRING, enum: ["male", "female"] },
            phone: { type: Type.STRING },
            street: { type: Type.STRING },
            buildingNo: { type: Type.STRING },
            rtRw: { type: Type.STRING },
            kelurahan: { type: Type.STRING },
            kecamatan: { type: Type.STRING },
            city: { type: Type.STRING },
            province: { type: Type.STRING },
            postalCode: { type: Type.STRING },
            country: { type: Type.STRING },
            countryCode: { type: Type.STRING },
            landmark: { type: Type.STRING },
            addressType: { type: Type.STRING, enum: ["residential", "office", "shop", "apartment", "village"] },
            latitude: { type: Type.NUMBER },
            longitude: { type: Type.NUMBER },
            fullAddress: { type: Type.STRING },
            shippingFormat: { type: Type.STRING },
            addressOnly: { type: Type.STRING }
          },
          required: ["name", "phone", "street", "city", "province", "postalCode", "country", "latitude", "longitude", "fullAddress", "shippingFormat"]
        }
      }
    });

    if (response.text) {
      const parsedAddress = JSON.parse(response.text);
      if (!parsedAddress.addressOnly) {
        parsedAddress.addressOnly = `${parsedAddress.street || ''}${parsedAddress.rtRw ? ', ' + parsedAddress.rtRw : ''}${parsedAddress.kelurahan ? ', Kel. ' + parsedAddress.kelurahan : ''}${parsedAddress.kecamatan ? ', Kec. ' + parsedAddress.kecamatan : ''}${parsedAddress.landmark ? ' (Patokan: ' + parsedAddress.landmark + ')' : ''}`;
      }
      return res.json({ address: parsedAddress });
    }

    return res.status(500).json({ error: "Empty response from Gemini API" });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    return res.status(500).json({ error: error.message || "Failed to generate AI address" });
  }
});

async function startServer() {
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
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 AlamatKu Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
