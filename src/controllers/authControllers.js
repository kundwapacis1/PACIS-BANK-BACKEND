import bcrypt from "bcrypt";
import User from "../models/User.js";
import Account from "../models/Account.js";

export const registerUser = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        // validate input
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "all fields are required"});
        }
        // 2. check if user already exists
        const existingUser = await User.findOne( { email });
        if (existingUser) {
            return res.status(400).json({ message: "user already exist "});
        }
        // 3. hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        // 4.create user
        const user = await user.create({
            fullName,
            email,
            password: hashedPassword
        });
        // 5. send response (exclude passowrd)
        res.status(201).json({
            message: "User registered successfull",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role
            }
        });
        // create bank account for user
        const accountNumber = "PAC" + Date.now();

        await Account.create({
            userId: user._id,
            accountNumber
        });
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};
 
export const loginUser = async (req, res) =>{
    try {
        const {email, passowrd } = req.body;
        //validate input
        if (!email || !password) {
            return res.status(400).json({ message: "all fields are required"});
        }
        // 2. check if user exist
        const user = await user.findOne({ email});
        if (!user){
            return res.status(400).json({ message: "Invalid credentials"});
        }
        // 3.check if account is active
        if (!user.isActive){
            return res.status(403).json({ message: "Account is disabled"});
        }
        // 4. compare passsword 
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch){
            return res.status(400).json({ message: "Invalid Credentials"});
        }
        // 5. generate JWT
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d"}
        );
        // 6. send response 
        res.json ({
            message: "Login successfull",
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role
            }
        });
    }  catch (error){
        re.status(500).json({ message: error.message });

    };

}