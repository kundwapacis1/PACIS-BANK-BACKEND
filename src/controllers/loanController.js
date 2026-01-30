import Loan from "../models/Loan.js";
import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";

// User request the loan
export const requestLoan  = async (req, res) => {
    try {
        const { amount } =req.body;

        const loan = await Loan.create({
            userId: req.user.id,
            amount,
        });
        res.status(201).json({
            message: "Loan request submitted",
            loan,
        });
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
};

//Admin: Approve Loan
export const approveLoan = async (req, res) =>{
    try{
        const loan = await Loan.findById(req.params.id);

        if(!loan) {
            return res.status(404).json({ message: "Loan not found"});
        }
        if (loan.status != "pending"){
            return res.status(400).json({ message: "Loan already processing"})
        }
        loan.status = "active";
        loan.approvedBy = req.user.id;
        await loan.save();

        // credit money to user account
        const account = await Account.findOne({ userId: loan.userId });
        account.balance +=loan.amount;
        await account.save();

        //record transaction
        await Transaction.create({
            userId: loan.userId,
            type: "loan",
            amount: loan.amaount,
            balanceAfter: account.balance,
        });
        res.json({ message: "Loan approved & credited", loan });
    } catch(error) {
        res.status(500).json({ message: error.message})
    }
};