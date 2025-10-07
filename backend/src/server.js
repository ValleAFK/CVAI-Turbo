import http from "http";
import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
app.use("/api/auth", authRoutes);

dotenv.config();

// 🚀 Start server
const PORT = process.env.PORT || 5000;

// Koble til databasen
connectDB();

// Opprett HTTP-server basert på Express-app
const server = http.createServer(app);

// Håndter ukjente unntak og promise-feil
process.on("uncaughtException", (err) => {
  console.error("💥 Ukjent feil:", err);
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("⚠️ Ubehandlet promise-feil:", reason);
});

// Start serveren
server.listen(PORT, () => {
  console.log(`✅ Server kjører på: http://localhost:${PORT}`);
  console.log("💾 Databasetilkobling aktiv og ruter lastet inn");
});

// Håndter når serveren stoppes manuelt
process.on("SIGINT", () => {
  console.log("🛑 Server avsluttes...");
  process.exit(0);
});
