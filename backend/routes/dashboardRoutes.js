import express from "express";
import District from "../models/districtModel.js";
import User from "../models/userModel.js";
import DistrictMonthly from "../models/districtMonthlyModel.js";

const router = express.Router();

// GET DASHBOARD STATS
router.get("/", async (req, res) => {
  try {
    const totalDistricts = await District.countDocuments();
    const totalUsers = await User.countDocuments();

    const monthlyData = await DistrictMonthly.find();

    const totalEmploymentDays = monthlyData.reduce(
      (sum, item) => sum + item.employment_days,
      0
    );

    res.json({
      totalDistricts,
      totalUsers,
      totalEmploymentDays,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
