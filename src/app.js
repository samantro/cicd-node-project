
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CI/CD learning project is running!"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    name: "CI/CD Learning Project"
  });
});

app.get("/users", (req, res) => {
  res.status(200).json({
    users: [
      { id: 1, name: "John" },
      { id: 2, name: "Jane" }
    ]
  });
});

module.exports = app;
