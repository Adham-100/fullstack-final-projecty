// This is the main file of the backend. We run it with: node index.js

// dotenv reads the .env file and puts the values inside process.env
require("dotenv").config();

const fs = require("fs");
const express = require("express");
const path = require("path");
const cors = require("cors");
const jsend = require("jsend");
const mongoose = require("mongoose");
const rateLimit = require("express-rate-limit");

// my own files
const logger = require("./middleware/logger");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const messageRoutes = require("./routes/messageRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const searchRoutes = require("./routes/searchRoutes");

const app = express();
const PORT = process.env.PORT || 4000;
const uploadsDir = process.env.VERCEL
  ? path.join("/tmp", "uploads")
  : path.join(__dirname, "uploads");

fs.mkdirSync(uploadsDir, { recursive: true });

let connectionPromise;
const connectToDatabase = () => {
  const uri = process.env.MONGODB_URI || process.env.localdb;
  if (!uri) {
    return Promise.reject(new Error("MONGODB_URI must be configured"));
  }
  if (mongoose.connection.readyState === 1) {
    return Promise.resolve(mongoose);
  }
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(uri).catch((err) => {
      connectionPromise = null;
      throw err;
    });
  }
  return connectionPromise;
};

// ---------- Global middlewares (they run on every request) ----------

app.use(logger); // print the method and the url in the console

// the frontend runs on port 3000 and the backend on port 4000,
// so the browser will block the requests if we don't use cors
app.use(
  cors({
    origin: process.env.FRONTEND_HOST || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(async (req, res, next) => {
  try {
    await connectToDatabase();
    next();
  } catch (err) {
    next(err);
  }
});

app.use(express.json()); // to be able to read req.body
app.use(jsend.middleware); // gives us res.jsend.success / fail / error

// make the uploaded images available for the browser
app.use("/uploads", express.static(uploadsDir));
app.use("/api/uploads", express.static(uploadsDir));

// every IP can send only 100 requests in 15 minutes to login and register
// (this stops someone who tries to guess passwords)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { status: "fail", data: { message: "Too many requests, try later" } },
});

// ---------- Routes ----------

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/search", searchRoutes);

// if no route matched the url
app.use((req, res) => {
  res.status(404).jsend.fail({ message: "This route does not exist" });
});

// ---------- Error handling middleware ----------
// It has 4 parameters, and it runs only when we call next(err)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).jsend.error("Something went wrong in the server");
});

// ---------- Connect to the database, then start the local server ----------
if (require.main === module) {
  connectToDatabase()
    .then(() => {
      console.log("Connected to MongoDB");
      app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error("Could not connect to MongoDB:", err.message);
      process.exitCode = 1;
    });
}

module.exports = app;
