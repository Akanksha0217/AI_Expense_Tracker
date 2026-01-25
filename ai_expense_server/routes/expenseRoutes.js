import express from "express";

import { addExpense, getExpenses, updateExpense, deleteExpense,  getWeeklyExpenses} from "../controllers/expenseController.js";
import {authMiddleware } from "../middleware/authMiddleware.js"

const router = express.Router();


router.post("/add",authMiddleware,addExpense);
router.get("/all",authMiddleware ,getExpenses);
router.put("/update/:id",authMiddleware, updateExpense);
router.delete("/delete/:id",authMiddleware, deleteExpense);
router.get("/weekly", authMiddleware, getWeeklyExpenses);

export default router;


