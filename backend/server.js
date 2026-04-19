const express = require("express");
const path = require("path");
const calcRoutes = require("./routes/calcRoutes");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

// Routes
app.use("/", calcRoutes);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "calculator-app" });
});

// Start server
app.listen(PORT, () => {
  console.log(`[Calculator] Server running on http://localhost:${PORT}`);
});
