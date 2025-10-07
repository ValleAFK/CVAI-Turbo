import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");
/**
 * AI SERVICE
 * -----------------
 * Inneholder all logikk for analyse av CV og stillingsannonser.
 * 
 * analyzeCV(filePath)  → Leser og analyserer innholdet i en PDF-fil
 * analyzeJob(text)     → Analyserer en stillingsannonse fra tekst-input
 */

/**
 * 🧠 analyzeCV
 * -------------
 * Leser innholdet i PDF, trekker ut nøkkelord, 
 * finner styrker og forbedringspunkter.
 */
export const analyzeCV = async (filePath) => {
  try {
    const buffer = fs.readFileSync(filePath);
    const data = await pdfParse(buffer);
    const text = data.text.toLowerCase();

    // Eksempel på enkel "AI"-analyse
    const skills = ["python", "javascript", "html", "css", "react", "node", "sql", "support", "customer service"];
    const strengths = [];
    const improvements = [];

    for (const skill of skills) {
      if (text.includes(skill)) {
        strengths.push(skill.charAt(0).toUpperCase() + skill.slice(1));
      } else {
        improvements.push(`Mer erfaring med ${skill}`);
      }
    }

    // Bonusanalyse: sjekk om CV nevner teamarbeid, kommunikasjon, etc.
    const softSkills = [];
    if (text.includes("team")) softSkills.push("Teamarbeid");
    if (text.includes("communication") || text.includes("kommunikasjon")) softSkills.push("Kommunikasjon");
    if (text.includes("leadership")) softSkills.push("Ledelse");

    return {
      summary: `CV inneholder ${strengths.length} av ${skills.length} tekniske ferdigheter.`,
      strengths,
      improvements,
      softSkills,
    };
  } catch (error) {
    console.error("❌ Feil i analyzeCV:", error);
    throw new Error("Klarte ikke å lese eller analysere PDF-filen.");
  }
};

/**
 * 🧾 analyzeJob
 * -------------
 * Analyserer tekst fra en stillingsannonse.
 * Finner nøkkelord og beskriver tone/oppsummering.
 */
export const analyzeJob = async (text) => {
  try {
    const lowerText = text.toLowerCase();

    const keywords = [];
    const skillList = ["python", "javascript", "html", "css", "react", "node", "sql", "support", "customer", "ai", "automation"];

    for (const skill of skillList) {
      if (lowerText.includes(skill)) {
        keywords.push(skill.charAt(0).toUpperCase() + skill.slice(1));
      }
    }

    // Enkel vurdering av tone
    let tone = "Nøytral";
    if (lowerText.includes("dynamic") || lowerText.includes("innovative")) tone = "Kreativ og fremoverlent";
    if (lowerText.includes("structured") || lowerText.includes("responsible")) tone = "Profesjonell og strukturert";
    if (lowerText.includes("fast-paced") || lowerText.includes("team player")) tone = "Team-orientert og rask";

    // Oppsummering
    const summary = `Annonsen etterspør ${keywords.length} relevante ferdigheter: ${keywords.join(", ")}.`;
    
    return {
      keywords,
      tone,
      summary,
    };
  } catch (error) {
    console.error("❌ Feil i analyzeJob:", error);
    throw new Error("Klarte ikke å analysere stillingsannonsen.");
  }
};
