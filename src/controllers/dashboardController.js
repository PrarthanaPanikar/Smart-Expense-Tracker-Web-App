import { Transaction } from "../models/Transaction.js";
import { Budget } from "../models/Budget.js";

function startOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth(), 1, 0, 0, 0, 0);
}

function endOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999);
}

export async function summary(req, res) {
  const now = new Date();
  const from = startOfMonth(now);
  const to = endOfMonth(now);

  const txns = await Transaction.find({
    userId: req.user.id,
    date: { $gte: from, $lte: to }
  }).populate("categoryId", "name type");

  const income = txns.filter((t) => t.type === "INCOME").reduce((a, t) => a + (t.amountBase || 0), 0);
  const expense = txns.filter((t) => t.type === "EXPENSE").reduce((a, t) => a + (t.amountBase || 0), 0);

  const byCategory = {};
  for (const t of txns) {
    if (t.type !== "EXPENSE") continue;
    const key = t.categoryId?.name || "Uncategorized";
    byCategory[key] = (byCategory[key] || 0) + (t.amountBase || 0);
  }

  const budgets = await Budget.find({ userId: req.user.id }).populate("categoryId", "name");
  const budgetAlerts = budgets
    .filter((b) => b.period === "monthly")
    .map((b) => {
      const name = b.categoryId?.name || "All Expenses";
      const spent = b.categoryId
        ? (byCategory[name] || 0)
        : Object.values(byCategory).reduce((a, v) => a + v, 0);
      const limit = b.amount;
      const usage = limit > 0 ? spent / limit : 0;
      return { budgetId: b._id, name, spent, limit, usage, level: usage >= 1 ? "OVER" : usage >= 0.8 ? "WARN" : "OK" };
    });

  res.json({
    period: { from, to },
    kpis: { income, expense, net: income - expense },
    byCategory,
    budgetAlerts
  });
}

export async function monthlyTrend(req, res) {
  const months = Math.min(24, Math.max(3, Number(req.query.months || 6)));
  const now = new Date();
  const points = [];

  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const from = startOfMonth(d);
    const to = endOfMonth(d);

    const txns = await Transaction.find({ userId: req.user.id, date: { $gte: from, $lte: to } });
    const income = txns.filter((t) => t.type === "INCOME").reduce((a, t) => a + (t.amountBase || 0), 0);
    const expense = txns.filter((t) => t.type === "EXPENSE").reduce((a, t) => a + (t.amountBase || 0), 0);
    points.push({ month: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, income, expense, net: income - expense });
  }

  res.json({ items: points });
}

