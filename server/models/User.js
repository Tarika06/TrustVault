const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  passwordHash: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["ADMIN", "CUSTOMER", "AUDITOR"],
    default: "CUSTOMER"
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  otp: {
  type: String
  },
  
  otpExpiresAt: {
  type: Date
  }

});

module.exports = mongoose.model("User", userSchema);
