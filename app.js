// app.js
const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
require("dotenv").config();

// Import routes
const categoryRoutes = require("./routes/categoryRoutes");
const itemRoutes = require("./routes/itemRoutes");

const app = express();

// Middleware
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: false })); // parse form data
app.use(methodOverride("_method")); // allow ?_method=PUT/DELETE in forms
app.use(express.static(path.join(__dirname, "public"))); // for css/js if needed

// Home route
app.get("/", (req, res) => {
  res.render("index", { title: "Inventory App" });
});

// Mount routers
app.use("/categories", categoryRoutes);
app.use("/items", itemRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render("404", { title: "Page Not Found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render("500", { title: "Server Error" });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
