
const app = require("./app");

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
