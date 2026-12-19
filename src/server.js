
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
    name: "CI/CD Learning Project",
  });
});

app.get("/users", (req, res) => {
  res.status(200).json({
    users: [
      { id: 1, name: "Vishal" },
      { id: 2, name: "Vikas" }
    ]
  });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
