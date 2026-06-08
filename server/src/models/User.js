const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["candidate", "interviewer", "admin"],
      default: "candidate",
    },
  },
  {
    timestamps: true,
  }
);

// Creates interface to interact with MongoDB.
const User = mongoose.model(
  "User",
  userSchema
);

module.exports = User;