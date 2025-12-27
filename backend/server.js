import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import districtRoutes from "./routes/districtRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import districtMonthlyRoutes from "./routes/districtMonthlyRoutes.js";
import csvRoutes from "./routes/csvRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/v1/districts", districtRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/monthly", districtMonthlyRoutes);
app.use("/api/v1/csv", csvRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
// DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
