import multer from "multer";
import Papa from "papaparse";
import fs from "node:fs";
import { z } from "zod";
import { Transaction } from "../models/Transaction.js";
import { User } from "../models/User.js";
import { convert } from "../utils/fx.js";
import { suggestCategoryName } from "../utils/categorize.js";
import { Category } from "../models/Category.js";

export const upload = multer({ dest: "server/uploads" });

const mappingSchema = z.object({
  dateField: z.string().min(1),
  descriptionField: z.string().min(1),
  amountField: z.string().min(1),
  typeField: z.string().min(1).optional(),
  currency: z.string().length(3).optional()
});

function parseType(v) {
  const s = String(v || "").toLowerCase();
  if (["income", "credit", "cr", "+", "in"].includes(s)) return "INCOME";
  if (["expense", "debit", "dr", "-", "out"].includes(s)) return "EXPENSE";
  return null;
}

async function autoCategoryId(userId, type, description) {
  const name = suggestCategoryName(description);
  if (!name) return null;
  const cat = await Category.findOne({ userId, type, name });
  return cat?._id || null;
}

export async function importCsv(req, res) {
  const mapping = mappingSchema.parse(req.body);
  if (!req.file) return res.status(400).json({ error: "file_required" });

  const content = fs.readFileSync(req.file.path, "utf8");
  const parsed = Papa.parse(content, { header: true, skipEmptyLines: true });
  const rows = Array.isArray(parsed.data) ? parsed.data : [];

  const user = await User.findById(req.user.id).select("baseCurrency");
  const base = user?.baseCurrency || (process.env.BASE_CURRENCY || "INR");

  let imported = 0;
  for (const r of rows) {
    const dateRaw = r[mapping.dateField];
    const desc = r[mapping.descriptionField];
    const amtRaw = r[mapping.amountField];
    const typeRaw = mapping.typeField ? r[mapping.typeField] : null;

    const amount = Number(String(amtRaw).replace(/[^\d.\-]/g, ""));
    if (!Number.isFinite(amount) || amount === 0) continue;
    const type = parseType(typeRaw) || (amount >= 0 ? "EXPENSE" : "INCOME");
    const absAmount = Math.abs(amount);

    const currency = (mapping.currency || "INR").toUpperCase();
    const amountBase = convert(absAmount, currency, base);
    const categoryId = await autoCategoryId(req.user.id, type, desc || "");

    await Transaction.create({
      userId: req.user.id,
      type,
      amount: absAmount,
      currency,
      amountBase,
      description: desc,
      date: new Date(dateRaw),
      source: "csv",
      categoryId
    });
    imported++;
  }

  fs.unlinkSync(req.file.path);
  res.json({ imported });
}

export async function ocrStub(req, res) {
  if (!req.file) return res.status(400).json({ error: "image_required" });
  res.json({
    lines: [
      "Café Latte - 180.00 INR",
      "GST - 9.00 INR",
      "Total - 189.00 INR"
    ],
    next: "You can convert these lines into a transaction manually (OCR is a stub)."
  });
}

