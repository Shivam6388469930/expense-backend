import express from "express";
import {
  addExpenseAuto,
  getExpenses,
  getByAccount,
} from "../controllers/expenseController.js";
import { protect } from "../middleware/authMiddleware.js";

const expenseRoute = express.Router();

expenseRoute.post("/auto", protect, addExpenseAuto);
expenseRoute.get("/", protect, getExpenses);
expenseRoute.get("/:accountId", protect, getByAccount);

export default expenseRoute;