import express from "express";
import District from "../models/districtModel.js";

const router = express.Router();

// TEST ROUTE (VERY IMPORTANT)
router.get("/test", (req, res) => {
  res.json({ message: "District route working" });
});

// SEED
router.get("/seed", async (req, res) => {
  try {
    await District.deleteMany({});
    await District.insertMany([
      {
        name: "Jaipur",
        population: 3070000,
        literacyRate: 76.5,
        area: 11117,
      },
      {
        name: "Udaipur",
        population: 1540000,
        literacyRate: 72.3,
        area: 11724,
      },
    ]);
    res.json({ message: "Districts seeded" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL
router.get("/", async (req, res) => {
  try {
    const districts = await District.find();
    res.json(districts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
