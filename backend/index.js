const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 7000;

const extraOrigins = (process.env.FRONTEND_URL || process.env.VITE_FRONTEND_URL || "")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);

const allowedOrigins = new Set([
  ...extraOrigins,
  "https://my-portfolio-xfch.onrender.com",
  "http://localhost:3000",
  "http://localhost:5173",
  "http://localhost:7000",
]);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server calls (Next.js API proxy, curl, health checks)
      if (!origin) return callback(null, true);

      const cleanOrigin = origin.replace(/\/$/, "");
      const isVercelPreview = /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(cleanOrigin);

      if (allowedOrigins.has(cleanOrigin) || isVercelPreview) {
        return callback(null, true);
      }

      console.log("Blocked by CORS. Origin:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));

// Health check routes
app.get("/", (req, res) => {
  res.send("Portfolio Backend is Up and Running!");
});

app.get("/health", (req, res) => {
  res.json({ ok: true, service: "portfolio-backend", timestamp: new Date().toISOString() });
});

// Contact routes
const contactRoutes = require("./routes/contact");
app.use("/api", contactRoutes);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Portfolio backend running on port ${PORT}`);
});
