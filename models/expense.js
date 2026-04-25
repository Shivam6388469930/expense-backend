import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },

  accountId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Account",
    default: null,
    // required: true,
    // index: true,
  },

  amount: {
    type: Number,
    required: true,
    min: 0,
  },

  type: {
    type: String,
    enum: ["credit", "debit"],
    required: true,
  },

  category: {
    type: String,
    enum: [
      "food",
      "shopping",
      "travel",
      "bills",
      "entertainment",
      "salary",
      "other",
    ],
    default: "other",
  },

  merchant: {
    type: String, // Amazon, Swiggy, etc.
    trim: true,
  },

  note: {
    type: String,
    trim: true,
  },

  source: {
    type: String,
    enum: ["sms", "manual", "bank_api"],
    default: "manual",
  },

  aiConfidence: {
    type: Number, // 0–1 (AI confidence score)
    default: 0,
  },

  transactionId: {
    type: String, // from bank SMS if available
  },

  date: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

/**
 * ⚡ Compound Index (very important)
 * Fast filtering by user + account + date
 */
expenseSchema.index({ userId: 1, accountId: 1, date: -1 });

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;