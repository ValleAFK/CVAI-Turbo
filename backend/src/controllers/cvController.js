import fs from "fs";
import path from "path";
import { analyzeCV } from "../services/aiService.js";
import { User } from "../models/User.js";

/**
 * Kontroller for opplasting og analyse av CV
 * 1️⃣ Tar imot PDF-fil via multer
 * 2️⃣ Kaller analyzeCV() for å trekke ut tekst og lage analyse
 * 3️⃣ Sletter filen etter bruk for å spare plass
 * 4️⃣ Lagrer analysen som et element i User.cvAnalyses
 * 5️⃣ Returnerer analyse + brukerinfo som JSON
 */

export const handleCVUpload = async (req, res) => {
  try {
    // Sjekk at fil faktisk ble lastet opp
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: "Ingen fil lastet opp." });
    }

    console.log("📄 Fil mottatt:", file.originalname);

    // Finn absolutt sti til filen
    const filePath = path.resolve(file.path);

    // Kjør AI-analysen
    const analysis = await analyzeCV(filePath);

    // Slett filen etter analyse (valgfritt men anbefalt)
    fs.unlinkSync(filePath);

    // Lagre i databasen
    // (her lager vi en ny bruker hver gang, men du kan senere koble på ekte bruker-ID)
    const user = await User.create({
      name: "Ukjent bruker",
      email: "",
      role: "Kandidat",
      cvAnalyses: [
        {
          uploadedFile: file.originalname,
          strengths: analysis.strengths,
          improvements: analysis.improvements,
        },
      ],
    });

    console.log(`✅ CV analysert og lagret for bruker-ID: ${user._id}`);

    // Send resultat tilbake som JSON
    res.status(200).json({
      message: "CV analysert og lagret ✅",
      userId: user._id,
      file: file.originalname,
      analysis,
    });
  } catch (error) {
    console.error("❌ Feil i handleCVUpload:", error);
    res.status(500).json({
      error: "Feil under CV-analyse. Se serverlogg for detaljer.",
      details: error.message,
    });
  }
};

export const getAllCVAnalyses = async (req, res) => {
  try {
    const users = await User.find();
    const allAnalyses = users.flatMap(u =>
      u.cvAnalyses.map(a => ({
        userId: u._id,
        userName: u.name,
        ...a.toObject()
      }))
    );

    res.status(200).json(allAnalyses);
  } catch (error) {
    console.error("❌ Feil i getAllCVAnalyses:", error);
    res.status(500).json({ error: "Kunne ikke hente CV-analyser." });
  }
};

export const getCVAnalysisById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "Bruker ikke funnet." });
    }

    res.status(200).json(user.cvAnalyses);
  } catch (error) {
    console.error("❌ Feil i getCVAnalysisById:", error);
    res.status(500).json({ error: "Kunne ikke hente analyse." });
  }
};

export const deleteCVAnalysis = async (req, res) => {
  try {
    const { userId, analysisId } = req.params;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "Bruker ikke funnet." });
    }

    user.cvAnalyses = user.cvAnalyses.filter(
      (a) => a._id.toString() !== analysisId
    );
    await user.save();

    res.status(200).json({ message: "Analyse slettet ✅" });
  } catch (error) {
    console.error("❌ Feil i deleteCVAnalysis:", error);
    res.status(500).json({ error: "Kunne ikke slette analyse." });
  }
};
