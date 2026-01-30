import mongoose from "mongoose";

const loanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // ✅ model names should be capitalized
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    interestRate: {
      type: Number,
      default: 10,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"], // ✅ fixed typo
      default: "pending",
    },

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

// ✅ CREATE THE MODEL
const Loan = mongoose.model("Loan", loanSchema);

export default Loan;
