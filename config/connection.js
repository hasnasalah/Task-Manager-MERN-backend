require("dotenv").config();
const mongoose = require("mongoose");

const uri = process.env.URI;

async function connectDB() {
  try {
    await mongoose.connect(uri);
    console.log("✅ Successfully connected to MongoDB!");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
}

module.exports = connectDB;
