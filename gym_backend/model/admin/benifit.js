const mongoose = require("mongoose");

const newBenefit = new mongoose.Schema({
  benifitname: { type: String, required: true },   // benefit name
  description: { type: String, required: true },   // short description
  image: { type: String }                          // image URL or path
});

const Benefit = mongoose.model("Benefit", newBenefit);
module.exports = Benefit;
