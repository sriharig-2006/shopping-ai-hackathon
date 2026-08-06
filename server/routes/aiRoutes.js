import express from "express";
import { predictCategory } from "../controllers/aiController.js";

const router = express.Router();

router.post("/predict", predictCategory);

export default router;