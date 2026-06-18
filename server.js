const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const bookRoutes = require("./routes/books");

const app = express();

// Middleware
app.use(express.json());

// Request Logger Middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
  next();
});

// API Routes
app.use("/api/books", bookRoutes);

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Online Bookstore API is running"
  });
});

// Invalid Route Handler
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message || "Internal Server Error"
  });
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });