import Expense from "../models/Expense.js";
import { categorizeExpense } from "../utils/aiCategory.js";

// CREATE expense
export const addExpense = async (req, res) => {
  try {
    const { amount, description, date ,userId } = req.body;

    // Use AI category detection
    const category = categorizeExpense(description);

    const expense = new Expense({
      amount,
      description,
      date,
      category,
      userId
    });

    await expense.save();
    res.status(201).json({ message: "Expense added", expense });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// READ all expenses
// export const getExpenses = async (req, res) => {
//   try {
//     const expenses = await Expense.find().sort({ date: -1 });
//     res.json(expenses);

//   } catch (error) {
//     res.status(500).json({ message: "Server Error", error });
//   }
// };



// READ only logged-in user's expenses
export const getExpenses = async (req, res) => {
  try {
    // req.user._id comes from your JWT (set in authMiddleware)
    const userId = req.user._id;

    // Find only expenses belonging to this user
    const expenses = await Expense.find({ userId }).sort({ date: -1});

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};




// UPDATE expense
export const updateExpense = async (req, res) => {
  try {
    const id = req.params.id;
    const { amount, description, date } = req.body;

    const category = categorizeExpense(description);

    const updatedData = {
      amount,
      description,
      date,
      category
    };

    const expense = await Expense.findByIdAndUpdate(id, updatedData, { new: true });

    res.json({ message: "Expense updated", expense });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// DELETE expense
export const deleteExpense = async (req, res) => {
  try {
    const id = req.params.id;
    await Expense.findByIdAndDelete(id);

    res.json({ message: "Expense deleted" });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


//getWeekly expenses
export const getWeeklyExpenses = async (req, res) => {
  try {
    const userId = req.user.id;

    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());

    const expenses = await Expense.find({
      user: userId,
      date: { $gte: startOfWeek }
    });
    const weeklyData = {
      Sun: 0, Mon: 0, Tue: 0, Wed: 0,
      Thu: 0, Fri: 0, Sat: 0
    };
    expenses.forEach(exp => {
      const day = new Date(exp.date).toLocaleString("en-US", { weekday: "short" });
      weeklyData[day] += exp.amount;
    });
    res.json({ success: true, weeklyData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};