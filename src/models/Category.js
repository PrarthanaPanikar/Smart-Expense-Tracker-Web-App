import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ["EXPENSE", "INCOME"], required: true },
    icon: { type: String }
  },
  { timestamps: true }
);

CategorySchema.index({ userId: 1, name: 1, type: 1 }, { unique: true });

export const Category = mongoose.model("Category", CategorySchema);

