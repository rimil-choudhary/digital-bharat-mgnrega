// backend/routes/apiRoutes.js
import express from "express";
import userRoutes from "./userRoutes.js";
import districtRoutes from "./districtRoutes.js";

const router = express.Router();

router.use("/users", userRoutes);
router.use("/districts", districtRoutes);

router.get("/test", (req, res) => {
  res.send("✅ API is working fine!");
});

export default router;
