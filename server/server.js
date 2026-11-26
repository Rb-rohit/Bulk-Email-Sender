import "./config/env.js";

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import campaignRoutes from "./routes/campaignRoutes.js";
import recipientRoutes from "./routes/recipientRoutes.js";
import trackingRoutes from "./routes/trackingRoutes.js";

console.log("EMAIL:", process.env.EMAIL);
console.log("APP_PASSWORD:", process.env.APP_PASSWORD?.length);

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Bulk Email Sender API Running" });
});
app.use("/api/auth", authRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/recipients", recipientRoutes);
app.use("/api/tracking", trackingRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
