import express from "express";
import {
  analyzeJobAd,
  getAllJobAnalyses,
  getJobAnalysisById,
  deleteJobAnalysis,
} from "../controllers/jobController.js";

const router = express.Router();

/**
 * JOB ROUTES
 * -----------------
 * POST   /api/job/analyze     -> Analyserer en ny stillingsannonse
 * GET    /api/job/            -> Henter alle stillingsanalyser
 * GET    /api/job/:id         -> Henter én spesifikk analyse etter ID
 * DELETE /api/job/:id         -> Sletter en stillingsanalyse
 */

// 🔹 POST – Analyser ny stillingsannonse
router.post("/analyze", analyzeJobAd);

// 🔹 GET – Hent alle analyser (for admin, dashboard eller testing)
router.get("/", getAllJobAnalyses);

// 🔹 GET – Hent én spesifikk stillingsanalyse etter ID
router.get("/:id", getJobAnalysisById);

// 🔹 DELETE – Slett en stillingsanalyse fra databasen
router.delete("/:id", deleteJobAnalysis);

export default router;
