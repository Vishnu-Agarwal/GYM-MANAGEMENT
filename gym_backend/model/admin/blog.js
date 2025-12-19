const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  datetime: { type: String, required: true }, // store as string for simplicity
});

module.exports = mongoose.model("Blog", blogSchema);
