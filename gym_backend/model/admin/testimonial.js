const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true },
    position: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String }, // URL or file path
  },
  { timestamps: true }
);

module.exports = mongoose.model("Testimonial", testimonialSchema);
