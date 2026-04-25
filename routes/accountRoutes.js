import express from "express";
import { addAccount, getAccounts } from "../controllers/accountController.js";
import { protect } from "../middleware/authMiddleware.js";

const accountRoute = express.Router();

accountRoute.post("/", protect, addAccount);
accountRoute.get("/", protect, getAccounts);

export default accountRoute;