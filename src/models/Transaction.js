import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
      
        type: {
            type: String,
            enum: ['deposit', 'withdraw', 'transfer', 'loan'],
            required: true
        },
        amount: {
            type: Number,
            required: true
        },
        balanceAfter: {
            type: Number,
            required: true
        }
    },
    { timestamp: true}
);
const Transaction  = mongoose.model("transaction", transactionSchema );

export default Transaction;