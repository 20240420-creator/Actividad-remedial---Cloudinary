import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  name: String,

  type: String,

  brand: String,

  dosage: String,

  stock: Number,

  expirationDate: Date,

  description: String,

  photo: String,

  status: String,
});

export default mongoose.model("Medicine", medicineSchema);
