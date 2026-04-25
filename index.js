import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import authRoute from "./routes/authRoutes.js";
import accountRoute from "./routes/accountRoutes.js";
import expenseRoute from "./routes/expenseRoutes.js";
import connectDb from "./config/db.js";
import morgan from "morgan";

const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(cors()); 
app.get("/", (req, res) => {
  res.send("Server running");
});

app.use("/api/v1", authRoute);
app.use("/accounts", accountRoute);
app.use("/api/v1/expense", expenseRoute);

const PORT = process.env.PORT || 5000;
connectDb();

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
