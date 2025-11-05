import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB Connected");
    } catch (err) {
        console.error("MongoDB connection error!", err.message);
        process.exit(1);
    }
}
connectDB();

app.get("/", (_req, res) => {
    res.send("Hello from Express!");
});

app.get("/api/health", (_req, res) => {
    res.json({ ok: true, message: "Api is up, DB Connected" });

});


const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`🌍 Server running at http://localhost:${PORT}`);
});