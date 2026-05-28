import { z } from "zod";
import { Budget } from "../models/Budget.js";

const createSchema = z.object({
  period: z.enum(["monthly", "weekly"]).default("monthly"),
  amount: z.number().positive(),
  currency: z.string().length(3),
  startOn: z.string(),
  categoryId: z.string().optional().nullable()
});

export async function listBudgets(req, res) {
  const items = await Budget.find({ userId: req.user.id }).sort({ createdAt: -1 }).populate("categoryId", "name type");
  res.json({ items });
}

export async function createBudget(req, res) {
  const body = createSchema.parse(req.body);
  const item = await Budget.create({
    userId: req.user.id,
    period: body.period,
    amount: body.amount,
    currency: body.currency.toUpperCase(),
    startOn: new Date(body.startOn),
    categoryId: body.categoryId || null
  });
  res.status(201).json({ item });
}

export async function deleteBudget(req, res) {
  const id = req.params.id;
  const r = await Budget.deleteOne({ _id: id, userId: req.user.id });
  if (r.deletedCount === 0) return res.status(404).json({ error: "not_found" });
  res.status(204).send();
}

