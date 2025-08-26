import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { config as loadEnv } from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

loadEnv();

const genAI = new GoogleGenerativeAI(process.env.VITE_GEMINI_API_KEY!);

export default defineConfig({
  plugins: [
    react(),
    {
      name: "vite-backend-route",
      configureServer(server) {
        server.middlewares.use("/api/summarize", async (req: any, res: any, next: () => void) => {
          if (req.method !== "POST") return next();

          let body = "";
          req.on("data", (chunk: any) => (body += chunk.toString()));
          req.on("end", async () => {
            try {
              const { text } = JSON.parse(body);

              const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
              const result = await model.generateContent(`Summarize this:\n${text}`);

              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ summary: result.response.text() }));
            } catch (err) {
              console.error(err);
              res.statusCode = 500;
              res.end(JSON.stringify({ error: "Something went wrong." }));
            }
          });
        });
      },
    },
  ],
});
