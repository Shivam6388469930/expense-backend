import jwt from "jsonwebtoken";
import User from "../models/user.js";
const JWT_SECRET="your_jwt_secret_key";

/**
 * 🔑 Generate Token
 */
const generateToken = (id) => {
  
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: "7d",
  });
};

/**
 * 📝 Signup
 */
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // validation
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    // check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // create user
    const user = await User.create({
      name,
      email,
      password,
    });

    res.status(201).json({
      msg: "Signup successful",
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/**
 * 🔐 Login
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      return res.status(400).json({ msg: "Email & password required" });
    }

    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }
    console.log("User authenticated:", user.email); // 🔥 DEBUG

    res.status(200).json({
      msg: "Login successful",
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};