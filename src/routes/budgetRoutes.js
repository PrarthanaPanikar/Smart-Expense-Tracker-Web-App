import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { createBudget, deleteBudget, listBudgets } from "../controllers/budgetController.js";

const r = Router();

r.get("/", auth, listBudgets);
r.post("/", auth, createBudget);
r.delete("/:id", auth, deleteBudget);

export default r;

