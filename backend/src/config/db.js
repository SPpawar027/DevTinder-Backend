const mongoose = require("mongoose");
require("dotenv").config();
// mongoose.connect("mongodb://localhost:27017/devtinder");

// const db = mongoose.connection;

// db.on("error", console.error.bind(console, "MongoDB connection error:"));
// db.once("open", () => {
//   console.log("Connected to MongoDB");
// });

// module.exports = db;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of hanging
    });
    console.log(`MongoDB Connected:1 ${conn.connection.host}`);
  } catch (err) {
    console.error(`Database Connection Error: ${err.message}`);
    // CRITICAL: Stop the server if the DB cannot connect on startup
    process.exit(1);
  }
};

mongoose.connection.on("error", (err) => {
  console.error(`MongoDB runtime error: ${err}`);
});

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected! Attempting to reconnect...");
});
module.exports = connectDB;
