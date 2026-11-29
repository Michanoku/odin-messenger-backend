import "dotenv/config"

import express from "express";
import morgan from "morgan";

const app = express();

// Use morgan if we are not testing
if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

// Use JSON
app.use(express.json());

// JSON 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 404,
    message: "This content does not exist.",
  });
});

// JSON error Handler
app.use((err, req, res, _next) => {
  const status = err.status || 500;
  if (status !== 404) {
    console.error(err);
  }

  res.status(status).json({
    error: status,
    message: err.message || "Something went wrong.",
  });
});

export default app;
