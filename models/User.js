const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  role: {
    type: String,
    enum: ["student", "admin"],
    default: "student"
  },

  department: String,
  year: String,

  // ✅ NEW FIELD
  rollNumber: String
});

module.exports = mongoose.model("User", userSchema);