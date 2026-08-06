import express from "express";

import {

getProducts,

getProduct,

addProduct,

updateProduct,

deleteProduct

} from "../controllers/productController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProducts);

router.get("/:id", getProduct);

router.post("/", verifyToken, addProduct);

router.put("/:id", verifyToken, updateProduct);

router.delete("/:id", verifyToken, deleteProduct);

export default router;