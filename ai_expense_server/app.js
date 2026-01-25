import cors from "cors";
import express from "express";
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// authRoutes = require("./routes/authRoutes");
// const expenseRoutes = require("./routes/expenseRoutes");

import expenseRoutes from "./routes/expenseRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import analyticsRoutes from "./routes/analytics.js";

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/expense", expenseRoutes);
app.use("/api/analytics", analyticsRoutes);


// Basic route to test server
app.get("/", (req, res) => {
  res.send("AI Expense Tracker Backend Running");
});

// Start server
const port = process.env.PORT || 5000;

console.log("Mongo URI:", process.env.MONGO_URI);  
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`)
  })
})
