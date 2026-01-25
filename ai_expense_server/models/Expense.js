import mongoose from "mongoose";

const ExpenseSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    default: "Others"  // AI will auto-detect later
  },
  date: {
    type: Date,
    default: Date.now
  },userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
}
}, { timestamps: true });

export default mongoose.model("Expense", ExpenseSchema);
