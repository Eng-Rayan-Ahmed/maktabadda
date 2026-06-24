import mongoose from "mongoose";
import UserModel from "../users/model.js";
import { validateUser } from "../users/model.js";

// =============================================
// REGISTER - Is-diiwaangelin
// =============================================
export const register = async (req, res) => {
  try {
    console.log("📝 Register request:", req.body);
    
    // 1. Validate user data
    const { error } = validateUser(req.body);
    if (error) {
      return res.status(400).json({
        status: false,
        message: error.details[0].message
      });
    }

    // 2. Check if email exists
    const existingUser = await UserModel.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).json({
        status: false,
        message: "Email already exists"
      });
    }

    // 3. Create new user
    const user = new UserModel({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      role: req.body.role || "Entry"
    });

    await user.save();
    console.log("✅ User created:", user.email);

    // 4. Return response (without password)
    res.status(201).json({
      status: true,
      message: "User registered successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error("❌ Register error:", error);
    res.status(500).json({
      status: false,
      message: error.message
    });
  }
};

// =============================================
// LOGIN - Soo gal (waxaad haysataa)
// =============================================
export const login = async (req, res) => {
  try {
    // get user data
    const { email, password } = req.body;

    // validate user data
    if (!email) {
      return res
        .status(400)
        .json({ status: false, message: "Email is required" });
    }

    if (!password) {
      return res
        .status(400)
        .json({ status: false, message: "Password is required" });
    }

    // check if email exists
    const user = await UserModel.findOne({ email }).select("+password");
    if (!user) {
      return res
        .status(404)
        .json({ status: false, message: "Invalid email or password" });
    }

    // check password
    const isMatch = await user.checkPassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ status: false, message: "Invalid email or password" });
    }

    // generate token
    const token = user.generateToken();

    // return token
    res.status(200).json({ 
      status: true, 
      data: { 
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }, 
        token 
      } 
    });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};