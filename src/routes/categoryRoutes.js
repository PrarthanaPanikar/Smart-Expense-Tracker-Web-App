import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { createCategory, listCategories } from "../controllers/categoryController.js";

const r = Router();

r.get("/", auth, listCategories);
r.post("/", auth, createCategory);

export default r;

