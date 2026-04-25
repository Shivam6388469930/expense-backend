import jwt from "jsonwebtoken";
import User from "../models/user.js";

const JWT_SECRET="your_jwt_secret_key";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log("AUTH HEADER:", req.headers.authorization);

   
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ msg: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    // 2️⃣ Verify token
    const decoded = jwt.verify(token,JWT_SECRET);

    // 3️⃣ User fetch (password hide)
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ msg: "User not found" });
    }

    // 4️⃣ Attach user to request
    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      msg: "Invalid or expired token",
      error: error.message, // optional debug
    });
  }
};