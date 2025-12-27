import express from "express";
import multer from "multer";
import csv from "csv-parser";
import fs from "fs";
import DistrictMonthly from "../models/districtMonthlyModel.js";

const router = express.Router();

// Multer config (temporary upload)
const upload = multer({ dest: "uploads/" });

// 🔹 CSV UPLOAD ROUTE
// POST /api/v1/csv/upload
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const results = [];

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (row) => {
        results.push(row);
      })
      .on("end", async () => {
        // 🔥 NORMALIZE DATA (MOST IMPORTANT)
        const formatted = results.map((row) => ({
          district: row.district.trim().toLowerCase(),
          month: row.month.trim().toLowerCase(),
          employment_days: Number(row.employment_days),
          work_done: Number(row.work_done),
          total_households: Number(row.total_households),
        }));

        // Optional: clear old data (recommended during testing)
        await DistrictMonthly.deleteMany({});

        await DistrictMonthly.insertMany(formatted);

        // delete temp file
        fs.unlinkSync(req.file.path);

        res.status(200).json({
          message: "✅ CSV uploaded & monthly data saved successfully",
          count: formatted.length,
        });
      });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
