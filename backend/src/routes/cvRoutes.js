import express from "express";
import multer from "multer";
import {
  handleCVUpload,
  getAllCVAnalyses,
  getCVAnalysisById,
  deleteCVAnalysis,
} from "../controllers/cvController.js";

const router = express.Router();

// 📁 Oppsett av multer for filopplasting
// Filer lagres midlertidig i /uploads/
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// 🔹 POST /api/cv/upload – Last opp og analyser en CV
router.post("/upload", upload.single("file"), handleCVUpload);

// 🔹 GET /api/cv – Hent alle analyserte CV-er
router.get("/", getAllCVAnalyses);

// 🔹 GET /api/cv/:id – Hent én spesifikk analyse (bruker-ID)
router.get("/:id", getCVAnalysisById);

// 🔹 DELETE /api/cv/:id – Slett en CV-analyse fra databasen
router.delete("/:id", deleteCVAnalysis);

export default router;
