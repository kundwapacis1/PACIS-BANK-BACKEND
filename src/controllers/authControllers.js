import bcrypt from "bcryptjs";
import User from "../models/User.js";


export const registerUser = async (req, res) => {
    try {
        const { fullname, email, password } =req.body;
        // validate input
        if (!fullname || !email || !password){
            return res.status(400).json({ message:" all fields are required "});
        }
        // check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists"});
        }

        //hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
      // create user
      const user = await User.create({
        fullname,
        email,
        password: hashedPassword
      });
      // send response (exclude password)
      res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            fullName: user.fullName,
            email: user.email,
            role: user.role
        }
      });
    } catch {
        res.status(500).json({ message: error.message });
    }
};