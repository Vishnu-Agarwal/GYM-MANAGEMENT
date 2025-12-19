const mongoose = require("mongoose");

// Define schema
const classSchema = new mongoose.Schema(
  {
    classname: {
      type: String,
      required: true,
      trim: true,
    },
    trainer: {
      type: String,
      required: true,
      trim: true,
    },
    day: {
      type: String,
      required: true, // e.g. "Monday"
    },
    time: {
      type: String,
      required: true, // e.g. "6.00am - 8.00am"
    },
  },
  { timestamps: true }
);

// Create model
const Class = mongoose.model("Class", classSchema);

module.exports = Class;
