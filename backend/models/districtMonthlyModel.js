import mongoose from "mongoose";

const districtMonthlySchema = new mongoose.Schema({
  district: {
    type: String,
    required: true,
  },
  month: {
    type: String,
    required: true,
  },
  employment_days: {
    type: Number,
    required: true,
  },
  work_done: {
    type: Number,
    required: true,
  },
  total_households: {
    type: Number,
    required: true,
  },
});

const DistrictMonthly = mongoose.model(
  "DistrictMonthly",
  districtMonthlySchema
);

export default DistrictMonthly;
