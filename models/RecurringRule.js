import mongoose from "mongoose";

const RecurringRuleSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    pattern: { type: String, required: true }, 
    type: { type: String, enum: ["INCOME", "EXPENSE"], required: true },
    amount: { type: Number, required: true },
    currency: { type: String, required: true, uppercase: true, minlength: 3, maxlength: 3 },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    description: { type: String, trim: true },
    nextRun: { type: Date, required: true, index: true },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const RecurringRule = mongoose.model("RecurringRule", RecurringRuleSchema);

