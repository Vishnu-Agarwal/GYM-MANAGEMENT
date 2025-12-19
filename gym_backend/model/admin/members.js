const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  joiningDate: { type: Date, required: true },
  lastDate: { type: Date },

  // 🆕 New fields
  membershipPlan: {
    type: String,
    enum: ["1 Month", "6 Months", "1 Year"],
    required: true,
  },
  amount: { type: Number, required: true },
  paymentMode: {
    type: String,
    enum: ["Online", "Cash"],
    required: true,
  },
});

module.exports = mongoose.model("Member", memberSchema);
