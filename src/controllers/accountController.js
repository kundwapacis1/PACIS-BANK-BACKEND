import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";

export const depositMoney = async (req,res) =>{
    try {
        const{ amount } = req.body;
        const userId = req.user.id;

        if (!amaount || amount <= 0) {
            return res.status(400).json({ message: "Invalid amount"});
        }
        const account = await Account.findOne({ userId });

        if (!account) {
            return res.status(400).json({ message: "Account not found"});
        }
        if (account.status !== "active") {
            return res.status(403).json({ message: "Account is frozen"});
        }
        account.balance += amount;
        await account.save();

        await Transaction.create({
            userId,
            accountId: account._id,
            type: "deposit",
            amount,
            balanceAfter: account.balance
        });
        res.json ({
            message: "Deposit successful",
            balance: account.balance
        });
    } catch (error){
        res.status(500).json({ message: error.message });
    }
};
export const withdrawMoney = async (req, res) => {
    try {
        const { amaount } =req.body;
        const userId = req.user.id;
        
        if (!amaount || amount <=0 ) {
            return res.status(400).json({ message: "Invalid amount"});
        }
        const account = await Account.findOne({ userId });

        if (!account) {
            return res.status(404).json({ message: "Account not found " });
        }
        if (account.active !== "active") {
            return res.status(403).json({message: "Account is frozen"});
        }
        if (account.balance < amount ) {
            return res.status(400).json({ message: "Insufficient funds"})
        }
        
            account.balance -= amount;
            await account.save();

            await Transaction.create({
                userId,
                accountId: account._id,
                type: "withdraw",
                amount,
                balanceAfter: account.balance
            });

            res.json({
                message: "Withdraw successful",
                balance: account.balance
            });
        
    } catch (error){
        res.status(500).json({ message: error.message });
    }
};