const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const connectDB = require("./src/config/db");

const aiRoutes = require("./src/routes/ai.routes");
const internshipRoutes = require("./src/routes/internship.routes");
const adminRoutes = require("./src/routes/admin.routes");
const certificateRoutes = require("./src/routes/certificate.routes");

const app = express();

const PORT = process.env.PORT || 5000;

/*
============================================================
  SECURITY HEADERS
  Adds standard hardening headers (X-Content-Type-Options,
  X-Frame-Options, Strict-Transport-Security, etc.). Helps
  with security-scanner trust (e.g. antivirus/webadvisor
  "reputation" scans) and basic hardening.
============================================================
*/

app.use(helmet());
app.disable("x-powered-by");

/*
============================================================
  DATABASE CONNECTION
  Opened at cold start; the error is already logged inside
  connectDB, and an unhandled rejection here would crash the
  function. Routes that use the database wait for it with
  `requireDB`, which also retries if the first attempt failed.
============================================================
*/

connectDB().catch(() => {});

const requireDB = (req, res, next) => {
  connectDB()
    .then(() => next())
    .catch(() =>
      res.status(503).json({
        success: false,
        message: "Database unavailable, please try again",
      })
    );
};


app.use(helmet());
app.disable("x-powered-by");

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(
  express.json({
    limit: "1mb",
  })
);

app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "CodeCPS AI Backend is running",
  });
});

app.use("/api/ai", aiRoutes);
app.use("/api/internship", requireDB, internshipRoutes);
app.use("/api/admin", requireDB, adminRoutes);
app.use("/api/certificate", requireDB, certificateRoutes);

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

/*
============================================================
  START SERVER (LOCAL ONLY)
  On Vercel, the exported `app` is used directly as a
  serverless function — app.listen is skipped there.
============================================================
*/

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 CodeCPS Backend running on port ${PORT}`);
  });
}

module.exports = app;