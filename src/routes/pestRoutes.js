import express from "express";
import { upload } from "../../config.js";
import {
  getPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
  searchBySpecies,
  filterByAge,
  countPets,
} from "../controllers/pestController.js";

const router = express.Router();

// Rutas de búsqueda/filtrado (antes de rutas con :id)
router.get("/search/species/:species", searchBySpecies);
router.get("/filter/age", filterByAge); // devuelve mascotas con age > 1
router.get("/count", countPets);

router.get("/", getPets);
router.get("/:id", getPetById);

router.post("/", upload.single("photo"), createPet);
router.put("/:id", upload.single("photo"), updatePet);
router.delete("/:id", deletePet);

export default router;
