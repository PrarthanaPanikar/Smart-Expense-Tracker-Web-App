import mongoose from "mongoose";

const BudgetSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    period: { type: String, enum: ["monthly", "weekly"], default: "monthly" },
    amount: { type: Number, required: true },
    currency: { type: String, required: true, uppercase: true, minlength: 3, maxlength: 3 },
    startOn: { type: Date, required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" }
  },
  { timestamps: true }
);

export const Budget = mongoose.model("Budget", BudgetSchema);

