import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/patitas";

mongoose
  .connect(uri)
  .then(() => console.log("MongoDB conectado"))
  .catch((error) => console.log("MongoDB connection error:", error));
