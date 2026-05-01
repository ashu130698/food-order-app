const cors = require("cors");
const express = require("express");
const helmet = require("helmet");

const menuRoutes = require("./routes/menu.routes");
const orderRoutes = require("./routes/orders.routes");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || true,
  }),
);
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

app.use((request, response) => {
  response.status(404).json({ error: `Route not found: ${request.method} ${request.originalUrl}` });
});

app.use((error, _request, response, _next) => {
  const statusCode = error.statusCode || error.status || 500;
  response.status(statusCode).json({
    error: statusCode === 500 ? "Internal server error" : error.message,
  });
});

module.exports = app;
