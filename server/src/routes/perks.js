import { Router } from "express";
import {
  createPerk,
  deletePerk,
  filterPerks,
  getAllPerks,
  getPerk,
  updatePerk,
} from "../controllers/perkController.js";

const router = Router();

router.get("/", filterPerks);
router.get("/all", getAllPerks);
router.get("/:id", getPerk);
router.post("/", createPerk);
// put vs patch: put is for full updates, patch is for partial updates. they will both work,However it is just a convention.
router.patch("/:id", updatePerk);
router.delete("/:id", deletePerk);

export default router;
