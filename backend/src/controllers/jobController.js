import { analyzeJob } from "../services/aiService.js";
import { Job } from "../models/Job.js";
import { User } from "../models/User.js";

/**
 * JOB CONTROLLER
 * -----------------
 * Ansvar:
 * 1️⃣ Tar imot en stillingsannonse (tekst, selskap, tittel, bruker-ID)
 * 2️⃣ Kaller analyzeJob() fra aiService.js for å trekke ut nøkkelord og tone
 * 3️⃣ Lagrer analysen i databasen som en Job-entry
 * 4️⃣ Hvis bruker-ID oppgis, kobler analysen til brukeren
 * 5️⃣ Returnerer full JSON-respons med alt som ble analysert og lagret
 */

export const analyzeJobAd = async (req, res) => {
  try {
    const { text, companyName, jobTitle, userId } = req.body;

    // 🔹 Sjekk input
    if (!text) {
      return res.status(400).json({ message: "Ingen tekst mottatt i forespørselen." });
    }

    console.log("🧾 Ny stillingsannonse mottatt for analyse...");
    if (companyName) console.log(`🏢 Selskap: ${companyName}`);
    if (jobTitle) console.log(`💼 Stilling: ${jobTitle}`);
    if (userId) console.log(`👤 Knyttes til bruker-ID: ${userId}`);

    // 🔹 1. Kjør analyse (fra aiService.js)
    const analysis = await analyzeJob(text);

    // 🔹 2. Lagre i databasen
    const jobEntry = await Job.create({
      companyName: companyName || "Ukjent selskap",
      jobTitle: jobTitle || "Ukjent stilling",
      keywords: analysis.keywords,
      tone: analysis.tone,
      summary: analysis.summary,
      matchScore: analysis.matchScore || null, // hvis du vil legge til senere
      createdAt: new Date(),
    });

    console.log(`✅ Stillingsannonse analysert og lagret med ID: ${jobEntry._id}`);

    // 🔹 3. (Valgfritt) Koble analysen til en bruker
    let userLinked = null;
    if (userId) {
      const user = await User.findById(userId);
      if (user) {
        // Du kan senere bruke dette til å matche brukers CV-er mot jobben
        user.latestJobAnalysis = {
          jobId: jobEntry._id,
          companyName: jobEntry.companyName,
          jobTitle: jobEntry.jobTitle,
          summary: jobEntry.summary,
        };
        await user.save();
        userLinked = user._id;
        console.log(`🔗 Knyttet stillingsanalyse til bruker: ${user.name} (${user._id})`);
      } else {
        console.warn("⚠️ Oppgitt bruker-ID finnes ikke i databasen.");
      }
    }

    // 🔹 4. Returner komplett JSON-respons
    res.status(200).json({
      message: "Stillingsannonse analysert og lagret ✅",
      job: {
        id: jobEntry._id,
        companyName: jobEntry.companyName,
        jobTitle: jobEntry.jobTitle,
        analysis,
      },
      linkedUser: userLinked || null,
    });
  } catch (error) {
    console.error("❌ Feil i analyzeJobAd:", error);
    res.status(500).json({
      error: "Feil under analyse av stillingsannonse.",
      details: error.message,
    });
  }
};

/**
 * Hent alle stillingsanalyser fra databasen
 * Brukes til f.eks. dashboard, historikk eller testing
 */
export const getAllJobAnalyses = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json({
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("❌ Feil ved henting av jobbanalyser:", error);
    res.status(500).json({
      error: "Kunne ikke hente stillingsanalyser.",
      details: error.message,
    });
  }
};

/**
 * Hent én spesifikk analyse ved ID
 * Eksempel: GET /api/job/:id
 */
export const getJobAnalysisById = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ message: "Ingen stillingsanalyse funnet med den ID-en." });
    }

    res.status(200).json(job);
  } catch (error) {
    console.error("❌ Feil ved henting av enkeltanalyse:", error);
    res.status(500).json({
      error: "Kunne ikke hente analyse.",
      details: error.message,
    });
  }
};

export const deleteJobAnalysis = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedJob = await Job.findByIdAndDelete(id);

    if (!deletedJob) {
      return res.status(404).json({ message: "Ingen stillingsanalyse funnet med den ID-en." });
    }

    console.log(`🗑️ Jobbanalyse slettet: ${deletedJob._id}`);

    res.status(200).json({
      message: "Stillingsanalyse slettet ✅",
      deletedId: deletedJob._id,
    });
  } catch (error) {
    console.error("❌ Feil i deleteJobAnalysis:", error);
    res.status(500).json({
      error: "Kunne ikke slette stillingsanalyse.",
      details: error.message,
    });
  }
};
