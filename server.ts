import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Initialize Google SDK safely
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } else {
    console.warn("GEMINI_API_KEY environment variable not found. AI-Powered Pet ID will run in simulation mode.");
  }
} catch (error) {
  console.error("Failed to initialize Google GenAI SDK:", error);
}

// In-Memory Lead Store for partnerships
const partnerships: any[] = [];

// API: Check status
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", aiEnabled: !!ai });
});

// API: Process partnership signups
app.post("/api/partnership", (req, res) => {
  const { name, email, role, organization, message } = req.body;
  if (!name || !email || !role) {
    return res.status(400).json({ success: false, error: "Required fields are missing." });
  }

  const led = {
    id: `lead_${Date.now()}`,
    name,
    email,
    role,
    organization: organization || "Individual Specialist",
    message: message || "Interested in joining iKalinga startup movement.",
    timestamp: new Date().toISOString()
  };

  partnerships.push(led);
  console.log("New Partnership Saved:", led);

  res.json({
    success: true,
    message: `Thank you, ${name}! Your partnership request as a ${role} has been received. Let's build a compassionate future together.`,
    data: led
  });
});

// API: Analyze Pet Photo through Gemini 1.5 Flash or Gemini 3.5 Flash
app.post("/api/analyze-pet", async (req, res) => {
  const { imageBase64, mimeType } = req.body;

  if (!imageBase64) {
    return res.status(400).json({ success: false, error: "Image data is required for analysis." });
  }

  // Fallback simulations if API Key is not set
  if (!ai) {
    // Return high quality simulation based on random pet categories for testing
    const simulationMimes = ["aspin", "puspin", "kitten", "pup"];
    const randomChoice = simulationMimes[Math.floor(Math.random() * simulationMimes.length)];

    setTimeout(() => {
      if (randomChoice === "aspin") {
        return res.json({
          success: true,
          breed: "Aspin (Philippine Forest Dog)",
          ageEstimate: "Around 1-2 years old",
          confidence: 94,
          temperament: ["Loyal", "Highly Alert", "Adaptive", "Extremely Resilient"],
          careInstructions: "Aspins thrive on simple active walks, balanced local nutrition, and active family engagement. Highly robust natural immune system, but requires timely anti-rabies vaccination.",
          funFact: "Aspin is a portmanteau of 'Asong Pinoy'. They are famous for being incredible watchdogs and extremely devoted companions to families.",
          primaryClass: "Aspin",
          source: "Simulation mode (No API Key configured)"
        });
      } else if (randomChoice === "puspin") {
        return res.json({
          success: true,
          breed: "Puspin (Domestic Shorthair Pinoy)",
          ageEstimate: "Approximately 8-10 months",
          confidence: 96,
          temperament: ["Independent", "Playful", "Resourceful", "Very affectionate"],
          careInstructions: "Provide a snug cardboard box, high-perch viewing spot, fresh clean water, and regular brushings to keep their short coat shiny. Natural pest hunting instincts are highly active.",
          funFact: "Puspin stands for 'Pusang Pinoy'. They are exceptionally clean, adjust brilliantly to small apartment scales, and possess rich coat colors.",
          primaryClass: "Puspin",
          source: "Simulation mode (No API Key configured)"
        });
      } else if (randomChoice === "kitten") {
        return res.json({
          success: true,
          breed: "Puspin Calico Kitten",
          ageEstimate: "Approx. 2-3 months",
          confidence: 89,
          temperament: ["Curious", "Vocal", "Spunky", "Energetic"],
          careInstructions: "Needs soft junior kitten food, litter-box training support, delicate warm bedding, and active teething chew toys to deter cords biting.",
          funFact: "Nearly all Calico cats are female due to x-chromosome genetics, bringing highly energetic cheerfulness and Philippine good-luck lore to homes.",
          primaryClass: "Cat",
          source: "Simulation mode (No API Key configured)"
        });
      } else {
        return res.json({
          success: true,
          breed: "Mixed Breed Puppy (Aspin cross)",
          ageEstimate: "Approx. 4-5 months",
          confidence: 91,
          temperament: ["Eager to please", "Social", "Inquisitive", "Gentle"],
          careInstructions: "Requires chew teething keys, early basic training prompts, high proteins nutrient foods, and mild socialization with other friendly animals.",
          funFact: "Young local puppies are highly responsive to voice modulations and construct deep lifelong loyalty bonds if treated with soft gentle hands.",
          primaryClass: "Dog",
          source: "Simulation mode (No API Key configured)"
        });
      }
    }, 1500);
    return;
  }

  try {
    // Process image base64
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
    const actualMimeType = mimeType || "image/jpeg";

    const imagePart = {
      inlineData: {
        mimeType: actualMimeType,
        data: cleanBase64,
      },
    };

    const promptText = `Analyze this animal image. Identify if the animal is a dog, cat, or another animal. 
Check if it represents a Philippine native breed such as an 'Aspin' (Philippine dog / Asong Pinoy) or a 'Puspin' (Philippine cat / Pusang Pinoy), or another mixed breed.
Provide structured information including:
1. 'breed': Primary breed or physical type identification (Aspin, Puspin, or specific mix).
2. 'ageEstimate': Estimated age as a human readable string.
3. 'confidence': A confidence score as an integer (from 50 to 99).
4. 'temperament': 3-4 key temperament adjectives describing this animal's likely character.
5. 'careInstructions': 2-3 lines of friendly care recommendations based on its type.
6. 'funFact': A captivating local or unique fun fact about this animal type.
7. 'primaryClass': MUST be exactly one of: 'Aspin', 'Puspin', 'Dog', 'Cat', 'Unknown' depending on context.

You must respond with raw valid JSON strictly adhering to the schema. Do not include markdown code block characters like \`\`\`json.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [imagePart, { text: promptText }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            breed: { type: Type.STRING, description: "Identified breed or type" },
            ageEstimate: { type: Type.STRING, description: "Estimated age" },
            confidence: { type: Type.INTEGER, description: "Confidence score out of 100" },
            temperament: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3-4 temperament traits" 
            },
            careInstructions: { type: Type.STRING, description: "Care tips" },
            funFact: { type: Type.STRING, description: "Fun fact" },
            primaryClass: { 
              type: Type.STRING, 
              description: "Strictly one of Aspin, Puspin, Dog, Cat, Unknown" 
            }
          },
          required: ["breed", "ageEstimate", "confidence", "temperament", "careInstructions", "funFact", "primaryClass"]
        }
      }
    });

    const textOutput = response.text || "";
    const parsedData = JSON.parse(textOutput.trim());
    
    res.json({
      success: true,
      ...parsedData,
      source: "Gemini AI"
    });

  } catch (error: any) {
    console.error("Gemini pet analysis failed:", error);
    res.status(500).json({
      success: false,
      error: "AI analysis server encountered a problem: " + (error.message || error)
    });
  }
});

// Setup Vite & Static Content Handlers
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    // Dev Mode Setup
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Use Vite middlewares to compile TS React assets
    app.use(vite.middlewares);
  } else {
    // Production Mode Setup
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[iKalinga Server] Online at http://localhost:${PORT} (${process.env.NODE_ENV || "development"})`);
  });
}

setupVite().catch((err) => {
  console.error("Failed to boot up Vite app server:", err);
});
