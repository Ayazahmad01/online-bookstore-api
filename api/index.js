const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const bookRoutes = require("../routes/books");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/books", bookRoutes);

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Online Bookstore API is running on Vercel"
  });
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err.message);
  });

module.exports = app;