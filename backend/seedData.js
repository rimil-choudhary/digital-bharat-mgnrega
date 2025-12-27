import mongoose from "mongoose";
import dotenv from "dotenv";
import District from "./models/districtModel.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected successfully");

    // Sample district data
    const sampleData = [
      {
        district: "Jaipur",
        total_households: 12000,
        work_done: 850,
        employment_days: 34000,
        month: "October",
      },
      {
        district: "Udaipur",
        total_households: 9500,
        work_done: 700,
        employment_days: 28000,
        month: "October",
      },
      {
        district: "Ajmer",
        total_households: 8800,
        work_done: 620,
        employment_days: 25000,
        month: "October",
      },
      {
        district: "Jodhpur",
        total_households: 10000,
        work_done: 760,
        employment_days: 31000,
        month: "October",
      },
    ];

    await District.deleteMany(); // Clear previous data
    await District.insertMany(sampleData);
    console.log("🌾 Sample district data inserted!");
    process.exit();
  } catch (error) {
    console.error("❌ Error inserting data:", error);
    process.exit(1);
  }
};

connectDB();
