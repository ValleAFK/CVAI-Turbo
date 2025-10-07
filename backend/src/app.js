import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import cvRoutes from "./routes/cvRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";

dotenv.config();

const app = express();

// 📦 Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 📁 Gjør 'uploads'-mappen tilgjengelig (for opplastede filer)
const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

import authRoutes from './routes/authRoutes.js';
import auth from './middleware/auth.js';

// 🧠 Routes
app.use('/api/auth', authRoutes);
app.use("/api/cv", auth, cvRoutes);
app.use("/api/job", auth, jobRoutes);

// 🩺 Health check route (for testing eller monitorering)
app.get("/", (req, res) => {
  res.json({
    message: "🚀 AI CV Assistant Backend kjører fint!",
    routes: {
      cv: "/api/cv",
      job: "/api/job",
    },
  });
});

// 🧱 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Endepunktet finnes ikke." });
});

// ⚠️ Error handler
app.use((err, req, res, next) => {
  console.error("💥 Serverfeil:", err);
  res.status(500).json({ error: "Intern serverfeil", details: err.message });
});

export default app;
