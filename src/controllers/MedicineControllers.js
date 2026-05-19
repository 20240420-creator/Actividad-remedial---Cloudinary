import mongoose from "mongoose";
import Medicine from "../model/Medicine.js";

export const getMedicines = async (req, res) => {
  try {
    const meds = await Medicine.find();
    res.json(meds);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const getMedicineById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid ID" });
    const med = await Medicine.findById(id);
    if (!med) return res.status(404).json({ message: "Medicine not found" });
    res.json(med);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const createMedicine = async (req, res) => {
  try {
    const { name, type, brand, dosage, stock, expirationDate, description, status } = req.body;
    if (!name || !type || !brand || stock === undefined || !status)
      return res.status(400).json({ message: "Missing required fields" });

    const medicine = new Medicine({
      name,
      type,
      brand,
      dosage,
      stock,
      expirationDate,
      description,
      status,
      photo: req.file ? req.file.path : req.body.photo || "",
    });
    await medicine.save();
    res.status(201).json(medicine);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const updateMedicine = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid ID" });

    const updateData = { ...req.body };
    if (req.file) updateData.photo = req.file.path;

    const med = await Medicine.findByIdAndUpdate(id, updateData, { new: true });
    if (!med) return res.status(404).json({ message: "Medicine not found" });
    res.json(med);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const deleteMedicine = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid ID" });

    const med = await Medicine.findByIdAndDelete(id);
    if (!med) return res.status(404).json({ message: "Medicine not found" });
    res.json({ message: "Medicine deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const searchByType = async (req, res) => {
  try {
    const { type } = req.params;
    const meds = await Medicine.find({ type: new RegExp(type, "i") });
    res.json(meds);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const stockAvailable = async (req, res) => {
  try {
    const meds = await Medicine.find({ stock: { $gt: 0 } });
    res.json(meds);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const countMedicines = async (req, res) => {
  try {
    const total = await Medicine.countDocuments();
    res.json({ total });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
