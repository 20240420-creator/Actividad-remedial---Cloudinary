import mongoose from "mongoose";

const petSchema = new mongoose.Schema({
  name: String,

  species: String,

  age: Number,

  owner: String,

  photo: String,

  status: String,
});

export default mongoose.model("Pet", petSchema);
