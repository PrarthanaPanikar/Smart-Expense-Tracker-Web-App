import { z } from "zod";
import { Transaction } from "../models/Transaction.js";
import { Category } from "../models/Category.js";
import { User } from "../models/User.js";
import { convert } from "../utils/fx.js";
import { suggestCategoryName } from "../utils/categorize.js";

const createSchema = z.object({
  type: z.enum(["INCOME", "EXPENSE"]),
  amount: z.number().positive(),
  currency: z.string().length(3),
  date: z.string(),
  description: z.string().trim().max(200).optional(),
  categoryId: z.string().optional(),
  source: z.enum(["manual", "csv", "ocr"]).optional()
});

const updateSchema = createSchema.partial();

async function ensureCategoryAuto(userId, type, description) {
  const name = suggestCategoryName(description);
  if (!name) return null;
  const cat = await Category.findOne({ userId, type, name });
  return cat?._id || null;
}

export async function listTransactions(req, res) {
  const page = Math.max(1, Number(req.query.page || 1));
  const size = Math.min(100, Math.max(1, Number(req.query.size || 20)));
  const type = req.query.type ? String(req.query.type) : null;
  const categoryId = req.query.categoryId ? String(req.query.categoryId) : null;

  const filter = { userId: req.user.id };
  if (type === "INCOME" || type === "EXPENSE") filter.type = type;
  if (categoryId) filter.categoryId = categoryId;

  const [items, total] = await Promise.all([
    Transaction.find(filter)
      .sort({ date: -1 })
      .skip((page - 1) * size)
      .limit(size)
      .populate("categoryId", "name type icon"),
    Transaction.countDocuments(filter)
  ]);

  res.json({ items, total, page, size });
}

export async function createTransaction(req, res) {
  const body = createSchema.parse(req.body);
  const user = await User.findById(req.user.id).select("baseCurrency");
  const base = user?.baseCurrency || (process.env.BASE_CURRENCY || "INR");

  const amountBase = convert(body.amount, body.currency, base);
  const categoryId =
    body.categoryId ||
    (await ensureCategoryAuto(req.user.id, body.type, body.description || ""));

  const item = await Transaction.create({
    userId: req.user.id,
    type: body.type,
    amount: body.amount,
    currency: body.currency.toUpperCase(),
    amountBase,
    description: body.description,
    date: new Date(body.date),
    source: body.source || "manual",
    categoryId
  });

  res.status(201).json({ item });
}

export async function updateTransaction(req, res) {
  const body = updateSchema.parse(req.body);
  const id = req.params.id;

  const txn = await Transaction.findOne({ _id: id, userId: req.user.id });
  if (!txn) return res.status(404).json({ error: "not_found" });

  const user = await User.findById(req.user.id).select("baseCurrency");
  const base = user?.baseCurrency || (process.env.BASE_CURRENCY || "INR");

  if (body.type) txn.type = body.type;
  if (body.amount != null) txn.amount = body.amount;
  if (body.currency) txn.currency = body.currency.toUpperCase();
  if (body.description != null) txn.description = body.description;
  if (body.date) txn.date = new Date(body.date);
  if (body.source) txn.source = body.source;

  if (body.categoryId != null) {
    txn.categoryId = body.categoryId || null;
  } else if (body.description || body.type) {
    const suggested = await ensureCategoryAuto(req.user.id, txn.type, txn.description || "");
    if (suggested) txn.categoryId = suggested;
  }

  txn.amountBase = convert(txn.amount, txn.currency, base);

  await txn.save();
  const populated = await Transaction.findById(txn._id).populate("categoryId", "name type icon");
  res.json({ item: populated });
}

export async function deleteTransaction(req, res) {
  const id = req.params.id;
  const r = await Transaction.deleteOne({ _id: id, userId: req.user.id });
  if (r.deletedCount === 0) return res.status(404).json({ error: "not_found" });
  res.status(204).send();
}

