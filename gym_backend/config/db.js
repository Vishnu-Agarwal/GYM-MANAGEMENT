const mongoose = require("mongoose");

const connection = async () => {
  try {
   await mongoose.connect("mongodb://127.0.0.1:27017/gym");

    console.log("MongoDB connected ✅");
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1); // exit process if DB connection fails
  }
};

module.exports = connection;
