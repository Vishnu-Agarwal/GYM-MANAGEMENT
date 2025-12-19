const mongoose = require("mongoose");

const newTrainer = new mongoose.Schema({
  username: { type: String },
  age: { type: Number },
  gender: { type: String },
  education: { type: String },
  description: { type: String },
  image: { type: String }
});

const Trainer = mongoose.model("Trainer", newTrainer);
module.exports=Trainer