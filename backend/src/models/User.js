import mongoose from "mongoose";

/**
 * USER MODEL
 * -----------------
 * Representerer en bruker som laster opp CV-er, får analyser
 * og eventuelt kobles til jobbanalyser.
 * 
 * Inneholder:
 * - Grunninfo (navn, e-post, rolle)
 * - CV-analyser (flere per bruker)
 * - Nyeste jobbanalyse (for fremtidig matching)
 * - Opprettet-tidspunkt
 */

// 🎯 Subschema for CV-analyser (hver opplasting)
const cvAnalysisSchema = new mongoose.Schema({
  uploadedFile: {
    type: String,
    required: true,
  },
  strengths: {
    type: [String],
    default: [],
  },
  improvements: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// 🎯 Subschema for den nyeste jobbanalysen (valgfritt)
const jobRefSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
  },
  companyName: String,
  jobTitle: String,
  summary: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// 🎯 Hovedschema for brukeren
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: "Kandidat",
  },
  cvAnalyses: [cvAnalysisSchema],
  latestJobAnalysis: jobRefSchema,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const User = mongoose.model("User", userSchema);
