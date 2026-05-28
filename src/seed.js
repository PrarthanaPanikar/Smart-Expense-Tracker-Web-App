import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDb } from "./config/db.js";
import { User } from "./models/User.js";
import { Category } from "./models/Category.js";
import { Transaction } from "./models/Transaction.js";
import { Budget } from "./models/Budget.js";
import { convert } from "./utils/fx.js";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI");
  process.exit(1);
}

await connectDb(MONGODB_URI);

const email = "demo@example.com";
const password = "Password@123";

await Promise.all([User.deleteMany({ email }), Category.deleteMany({}), Transaction.deleteMany({}), Budget.deleteMany({})]);

const user = await User.create({
  name: "Demo User",
  email,
  passwordHash: await bcrypt.hash(password, 10),
  baseCurrency: process.env.BASE_CURRENCY || "INR"
});

const cats = await Category.insertMany([
  { userId: user._id, name: "Food", type: "EXPENSE", icon: "🍔" },
  { userId: user._id, name: "Rent", type: "EXPENSE", icon: "🏠" },
  { userId: user._id, name: "Travel", type: "EXPENSE", icon: "🚌" },
  { userId: user._id, name: "Bills", type: "EXPENSE", icon: "💡" },
  { userId: user._id, name: "Education", type: "EXPENSE", icon: "🎓" },
  { userId: user._id, name: "Salary", type: "INCOME", icon: "💼" }
]);

const byName = Object.fromEntries(cats.map((c) => [c.name, c]));

function addTxn({ type, amount, currency, date, description, category }) {
  const base = user.baseCurrency;
  return {
    userId: user._id,
    type,
    amount,
    currency,
    amountBase: convert(amount, currency, base),
    date: new Date(date),
    description,
    source: "manual",
    categoryId: category ? byName[category]?._id : null
  };
}

await Transaction.insertMany([
  addTxn({ type: "INCOME", amount: 50000, currency: "INR", date: "2026-05-01", description: "Monthly salary", category: "Salary" }),
  addTxn({ type: "EXPENSE", amount: 12000, currency: "INR", date: "2026-05-02", description: "House rent May", category: "Rent" }),
  addTxn({ type: "EXPENSE", amount: 600, currency: "INR", date: "2026-05-04", description: "Zomato dinner", category: "Food" }),
  addTxn({ type: "EXPENSE", amount: 350, currency: "INR", date: "2026-05-05", description: "Metro card recharge", category: "Travel" }),
  addTxn({ type: "EXPENSE", amount: 1100, currency: "INR", date: "2026-05-07", description: "Electricity bill", category: "Bills" }),
  addTxn({ type: "EXPENSE", amount: 19, currency: "USD", date: "2026-05-10", description: "Udemy course", category: "Education" })
]);

await Budget.insertMany([
  { userId: user._id, period: "monthly", amount: 5000, currency: "INR", startOn: new Date("2026-05-01"), categoryId: byName["Food"]._id },
  { userId: user._id, period: "monthly", amount: 2000, currency: "INR", startOn: new Date("2026-05-01"), categoryId: byName["Travel"]._id },
  { userId: user._id, period: "monthly", amount: 25000, currency: "INR", startOn: new Date("2026-05-01"), categoryId: null }
]);

console.log("Seeded demo user:");
console.log({ email, password });
process.exit(0);

