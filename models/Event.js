const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  venue: String,
  date: String,
  time: String,
  department: String,
  eligibility: String,
  maxParticipants: Number,

  // 👇 NEW FIELD
  registeredStudents: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ]

}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);