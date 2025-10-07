import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();


export const connectDB = async () => {
  try {
    const mongoURI = process.env.DATABASE_URL || "mongodb://localhost:27017/aicv";
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`💾 MongoDB koblet til: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ Kunne ikke koble til MongoDB:", error.message);
    process.exit(1);
  }
};
