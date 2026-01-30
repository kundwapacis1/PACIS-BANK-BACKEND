import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        accountNumber: {
            type: String,
            unique: true,
            required: true
        },
        balance: {
            type: Number,
            default: 0
        },
        status: {
            type: String,
            enum: [ "active", "frozen"],
            default: "active"
        }
    },{
        timestamps: true
    }
);
const Account = mongoose.model("Account", accountSchema);

export default Account;