const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },

  address: {
    type: String,
    trim: true,
  },

  password: {
    type: String,
    required: true,
  },

  image: {
    type: String, // URL or local path
    default: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", // fallback avatar
  },

  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", userSchema);
