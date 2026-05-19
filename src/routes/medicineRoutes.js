import express from "express";
import { upload } from "../../config.js";
import {
  getMedicines,
  getMedicineById,
  createMedicine,
  updateMedicine,
  deleteMedicine,
  stockAvailable,
  countMedicines,
  searchByType,
} from "../controllers/MedicineControllers.js";

const router = express.Router();

// Búsquedas/filtrado
router.get("/search/type/:type", searchByType);
router.get("/stock", stockAvailable);
router.get("/count", countMedicines);

router.get("/", getMedicines);
router.get("/:id", getMedicineById);

router.post("/", upload.single("photo"), createMedicine);
router.put("/:id", upload.single("photo"), updateMedicine);
router.delete("/:id", deleteMedicine);

export default router;
