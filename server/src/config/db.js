const mongoose = require("mongoose");

/*
============================================================
  DATABASE CONNECTION
  Connects once and reuses the connection; while it is being
  opened, every caller waits on the same promise.

  On Vercel a failed connection must never call process.exit:
  that kills the serverless function, so every request fails
  with FUNCTION_INVOCATION_FAILED. There the error is thrown
  instead and the next request tries again. Locally a failed
  connection still stops the server, as before.
============================================================
*/

let connecting = null;

const connectDB = () => {
  if (mongoose.connection.readyState === 1) {
    return Promise.resolve(mongoose.connection);
  }

  if (!connecting) {
    connecting = mongoose
      // fail before Vercel's function timeout (default 10s) instead of hanging 30s
      .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
      .then(() => {
        console.log("MongoDB connected successfully");
        return mongoose.connection;
      })
      .catch((error) => {
        connecting = null;

        console.error(
          "MongoDB connection error:",
          error.message
        );

        if (!process.env.VERCEL) {
          process.exit(1);
        }

        throw error;
      });
  }

  return connecting;
};

module.exports = connectDB;
