const express = require("express");
const bodyParser = require("express").json;
const cors = require("cors");
const authRoutes = require("./routes/auth");
const contentRoutes = require("./routes/content");

const app = express();
app.use(bodyParser());

app.use(
  cors({
    origin: "*", // atau bisa ganti dengan domain yang diizinkan
  })
);

app.get("/", (req, res) => res.json({ message: "Node.js JWT + Postgres API" }));

app.use("/api/auth", authRoutes);
app.use("/api/contents", contentRoutes);

// error handler
app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ error: err.message || "Internal Server Error" });
});

module.exports = app;
