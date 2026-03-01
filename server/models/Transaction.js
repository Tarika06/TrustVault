const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  fromUser: String,
  toUser: String,
  amount: Number,
  hash: String,
  signature: String
});

module.exports = mongoose.model("Transaction", transactionSchema);
