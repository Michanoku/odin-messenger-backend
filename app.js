import "dotenv/config";

import express from "express";
import passport from "passport";
import morgan from "morgan";

// Import configs
import sessionMiddleware from "./config/session.js";
import "./config/passport.js";

// Import routes
import userRoutes from "./routes/userRoutes.js";

const app = express();

// Don't use morgan in testing to not clog up the log
if (process.env.NODE_ENV !== "test") {
app.use(morgan("dev"));
}

// JSON
app.use(express.json());

// Session and Passport
app.use(sessionMiddleware);
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/user", userRoutes);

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
