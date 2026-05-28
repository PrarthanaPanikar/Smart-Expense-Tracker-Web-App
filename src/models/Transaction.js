import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: ["INCOME", "EXPENSE"], required: true },
    amount: { type: Number, required: true },
    currency: { type: String, required: true, uppercase: true, minlength: 3, maxlength: 3 },
    amountBase: { type: Number, required: true },
    description: { type: String, trim: true },
    date: { type: Date, required: true, index: true },
    source: { type: String, enum: ["manual", "csv", "ocr"], default: "manual" },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    recurringId: { type: mongoose.Schema.Types.ObjectId, ref: "RecurringRule" }
  },
  { timestamps: true }
);

TransactionSchema.index({ userId: 1, date: -1 });

export const Transaction = mongoose.model("Transaction", TransactionSchema);

