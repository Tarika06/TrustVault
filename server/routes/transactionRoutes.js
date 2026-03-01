const express = require("express");
const router = express.Router();

const mockAuth = require("../middleware/mockAuth");
const checkAccess = require("../middleware/aclMiddleware");

const Transaction = require("../models/Transaction");
const { signData, verifySignature } = require("../utils/signatureUtil");


// ======================================================
// 1️⃣ ACL DEMO ROUTES (ACCESS CONTROL MATRIX / ACL)
// ======================================================

// View transactions (READ)
router.get(
  "/transactions/view",
  mockAuth,
  checkAccess("transactions", "read"),
  (req, res) => {
    res.json({ message: "Transaction history accessed (ACL passed)" });
  }
);

// Create transaction (WRITE)
router.post(
  "/transactions/view",
  mockAuth,
  checkAccess("transactions", "write"),
  (req, res) => {
    res.json({ message: "Transaction created (ACL passed)" });
  }
);


// ======================================================
// 2️⃣ DIGITAL SIGNATURE – CREATE SIGNED TRANSACTION
// ======================================================
router.post("/transaction", mockAuth, async (req, res) => {
  try {
    const { toUser, amount } = req.body;

    if (!toUser || !amount) {
      return res.status(400).json({ message: "Invalid transaction data" });
    }

    const data = `${req.user.username}->${toUser}:${amount}`;

    // 🔐 Create hash + digital signature
    const { hash, signature } = signData(data);

    const tx = await Transaction.create({
      fromUser: req.user.username,
      toUser,
      amount,
      hash,
      signature
    });

    res.json({
      message: "Transaction signed and stored",
      transactionId: tx._id
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ======================================================
// 3️⃣ VERIFY DIGITAL SIGNATURE (INTEGRITY CHECK)
// ======================================================
router.get("/transaction/:id/verify", mockAuth, async (req, res) => {
  try {
    const tx = await Transaction.findById(req.params.id);
    if (!tx) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    const data = `${tx.fromUser}->${tx.toUser}:${tx.amount}`;
    const valid = verifySignature(data, tx.signature);

    res.json({
      integrity: valid ? "INTACT" : "TAMPERED",
      validSignature: valid
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
