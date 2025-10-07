import mongoose from "mongoose";

/**
 * JOB MODEL
 * -----------------
 * Representerer en analysert stillingsannonse.
 * Inneholder:
 * - selskapets navn
 * - stillingstittel
 * - identifiserte nøkkelord fra AI-analyse
 * - tone og oppsummering
 * - (valgfritt) matchScore hvis du senere vil sammenligne med CV
 * - tidspunkt for lagring
 */

const jobSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
    default: "Ukjent selskap",
  },
  jobTitle: {
    type: String,
    required: true,
    default: "Ukjent stilling",
  },
  keywords: {
    type: [String],
    default: [],
  },
  tone: {
    type: String,
    default: "Uspesifisert",
  },
  summary: {
    type: String,
    default: "",
  },
  matchScore: {
    type: Number,
    default: null, // kan brukes senere for AI-match mellom CV og stilling
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Job = mongoose.model("Job", jobSchema);
