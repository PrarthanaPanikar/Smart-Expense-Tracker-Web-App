import { Router } from "express";
import { auth } from "../middleware/auth.js";
import {
  createTransaction,
  deleteTransaction,
  listTransactions,
  updateTransaction
} from "../controllers/transactionController.js";

const r = Router();

r.get("/", auth, listTransactions);
r.post("/", auth, createTransaction);
r.patch("/:id", auth, updateTransaction);
r.delete("/:id", auth, deleteTransaction);

export default r;

