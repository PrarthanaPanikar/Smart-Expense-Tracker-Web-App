import { z } from "zod";
import { Category } from "../models/Category.js";

const createSchema = z.object({
  name: z.string().trim().min(1).max(40),
  type: z.enum(["EXPENSE", "INCOME"]),
  icon: z.string().trim().max(10).optional()
});

export async function listCategories(req, res) {
  const items = await Category.find({ userId: req.user.id }).sort({ type: 1, name: 1 });
  res.json({ items });
}

export async function createCategory(req, res) {
  const body = createSchema.parse(req.body);
  const cat = await Category.create({ ...body, userId: req.user.id });
  res.status(201).json({ item: cat });
}

