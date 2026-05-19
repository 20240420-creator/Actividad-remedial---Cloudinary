import mongoose from "mongoose";
import Pet from "../model/pest.js";

export const getPets = async (req, res) => {
  try {
    const pets = await Pet.find();
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const getPetById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid ID" });
    const pet = await Pet.findById(id);
    if (!pet) return res.status(404).json({ message: "Pet not found" });
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const createPet = async (req, res) => {
  try {
    const { name, species, age, owner, status } = req.body;
    if (!name || !species || age === undefined || !owner || !status)
      return res.status(400).json({ message: "Missing required fields" });

    const pet = new Pet({
      name,
      species,
      age,
      owner,
      status,
      photo: req.file ? req.file.path : req.body.photo || "",
    });

    await pet.save();
    res.status(201).json(pet);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const updatePet = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid ID" });

    const updateData = { ...req.body };
    if (req.file) updateData.photo = req.file.path;

    const pet = await Pet.findByIdAndUpdate(id, updateData, { new: true });
    if (!pet) return res.status(404).json({ message: "Pet not found" });
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const deletePet = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid ID" });

    const pet = await Pet.findByIdAndDelete(id);
    if (!pet) return res.status(404).json({ message: "Pet not found" });
    res.json({ message: "Pet deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const searchBySpecies = async (req, res) => {
  try {
    const { species } = req.params;
    const pets = await Pet.find({ species: new RegExp(species, "i") });
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// devuelve mascotas con age > minYear (por defecto 1)
export const filterByAge = async (req, res) => {
  try {
    const min = Number(req.query.min) || 1;
    const pets = await Pet.find({ age: { $gt: min } });
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const countPets = async (req, res) => {
  try {
    const total = await Pet.countDocuments();
    res.json({ total });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
