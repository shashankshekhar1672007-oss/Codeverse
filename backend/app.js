const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const { clientOrigin, nodeEnv } = require("./config/env");
const routes = require("./routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const allowedOrigins = clientOrigin
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const app = express();
if (nodeEnv === "production") {
  // Trust one reverse-proxy hop in hosted environments so rate limits key on client IP.
  app.set("trust proxy", 1);
}
app.use(helmet());
app.use(cors({ origin: allowedOrigins.length <= 1 ? allowedOrigins[0] : allowedOrigins }));
app.use(express.json({ limit: "100kb" })); // submitted code is small; keep the cap low
app.use("/api", rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: { message: "Too many requests. Please slow down.", code: "RATE_LIMITED" } },
}));
app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
