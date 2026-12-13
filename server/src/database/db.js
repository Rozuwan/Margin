const mongoose = require("mongoose");

async function connectDB() {
  if (!process.env.MONGODB_URL) {
    console.warn("MONGODB_URL not set, skipping DB connection");
    return;
  }

  await mongoose.connect(process.env.MONGODB_URL);
  console.log("MongoDB connected");
}

module.exports = connectDB;
