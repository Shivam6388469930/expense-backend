import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    bankName: {
      type: String,
      required: true,
      trim: true,
    },

    accountNumber: {
      type: String,
      required: true,
      minlength: 8,
      maxlength: 20,
      select: false, // 🔐 hidden
    },

    maskedAccountNumber: {
      type: String,
    },

    accountType: {
      type: String,
      enum: ["savings", "current", "credit"],
      default: "savings",
    },

    balance: {
      type: Number,
      default: 0,
    },

    currency: {
      type: String,
      default: "INR",
    },
  },
  { timestamps: true }
);

/**
 * 🔒 Mask account number (OPTIMIZED)
 */
accountSchema.pre("save", function () {
  if (this.isModified("accountNumber")) {
    const last4 = this.accountNumber.slice(-4);
    this.maskedAccountNumber = "****" + last4;
  }
});

const Account =
  mongoose.models.Account || mongoose.model("Account", accountSchema);

export default Account;