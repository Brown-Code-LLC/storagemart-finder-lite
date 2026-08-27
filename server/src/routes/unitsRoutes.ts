import { Router } from "express";
import { getUnits, reserveUnit } from "../controllers/unitsController.js";

const router = Router();

router.get("/", getUnits);
router.patch("/:id/reserve", reserveUnit);

export default router;
