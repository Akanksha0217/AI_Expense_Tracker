import express from "express";
import Expense from "../models/Expense.js";

const router = express.Router();

// Get analytics data
router.get("/:userId", async (req, res) => {
  try {
    console.log("👉 Analytics route hit");
    const { userId } = req.params;
    console.log("👉 User ID:", userId);
    
   const expenses = await Expense.find({ userId }).sort({ date: -1});
    // const expenses = await Expense.find({ userId });
    //  res.json(expenses);
    console.log("👉 Expenses found:", expenses);

    // Total Spent
    const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

    // Category-wise spending
    const categoryMap = {};
    expenses.forEach(exp => {
      const cat = exp.category || "Other";
      categoryMap[cat] = (categoryMap[cat] || 0) + exp.amount;
    });

    // Month-wise spending
    const monthMap = {};
    expenses.forEach(exp => {
      const month = new Date(exp.date).toLocaleString("en-US", { month: "short" });
      monthMap[month] = (monthMap[month] || 0) + exp.amount;
    });

    // AI Insights
    const topCategory = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0];

    const aiInsight = `You spent the most on ${topCategory[0]} with ₹${topCategory[1]}. Try to manage your ${topCategory[0]} spending.`;

    res.json({
      totalSpent,
      categoryData: categoryMap,
      monthData: monthMap,
      aiInsight
    });

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

export default router;
