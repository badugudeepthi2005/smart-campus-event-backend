const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({

  title: String,
  description: String,
  date: Date,

  image: String,

  category: {
    type: String,
    enum: ["college", "department"],
    default: "college"
  },

  department: {
    type: String,
    default: "All"   // ✅ IMPORTANT FIX
  },

  maxParticipants: Number,

  registeredStudents: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ]

});

module.exports = mongoose.model("Event", eventSchema);