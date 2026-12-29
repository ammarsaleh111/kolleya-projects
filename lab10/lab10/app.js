const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/", (req, res) => {
  res.json({
    message: "CSE343 Lab 10 Backend is running!",
    student: "Ammar Ahmed Saleh (24p0212)",
  });
});

module.exports = app;
