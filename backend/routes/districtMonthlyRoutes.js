import express from "express";
import DistrictMonthly from "../models/districtMonthlyModel.js";

const router = express.Router();

// 🔹 GET MONTHLY DATA BY DISTRICT + MONTH
// GET /api/v1/monthly?district=jaipur&month=january
router.get("/", async (req, res) => {
  let { district, month } = req.query;

  if (!district || !month) {
    return res
      .status(400)
      .json({ message: "District and month are required" });
  }

  // 🔥 NORMALIZE INPUT (MATCH CSV DATA)
  district = district.trim().toLowerCase();
  month = month.trim().toLowerCase();

  try {
    const data = await DistrictMonthly.findOne({ district, month });

    if (!data) {
      return res
        .status(404)
        .json({ message: "No data found for selected district and month" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 OPTIONAL: SEED ROUTE (FOR QUICK TESTING)
router.get("/seed", async (req, res) => {
  try {
    const sampleData = [
      {
        district: "jaipur",
        month: "january",
        employment_days: 120000,
        work_done: 5400,
        total_households: 32000,
      },
      {
        district: "udaipur",
        month: "january",
        employment_days: 90000,
        work_done: 4200,
        total_households: 25000,
      },
    ];

    await DistrictMonthly.deleteMany({});
    await DistrictMonthly.insertMany(sampleData);

    res.json({ message: "✅ Monthly seed data added" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
