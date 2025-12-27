import mongoose from "mongoose";

const districtSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  population: Number,
  literacyRate: Number,
  area: Number,
});

const District = mongoose.model("District", districtSchema);
export default District;
