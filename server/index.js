import express from "express";;
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config(); // loads environment variables from the .env file

const app = express();
app.use(cors()); // allows frontend to access backend.
app.use(express.json()); // lets us parse json.

await mongoose.connect(process.env.MONGODB_URI);
console.log("✅ Connected to MongoDB Atlas");

app.get