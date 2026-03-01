const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  encryptedBalance: {
    type: String,
    required: true
  },
  encryptedCardNumber: {
    type: String,
    required: true
  },
  encryptedAESKey: {
    type: String,        // base64
    required: true
  }
});

module.exports = mongoose.model("Account", accountSchema);
