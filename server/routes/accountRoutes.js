const express = require("express");
const router = express.Router();

const mockAuth = require("../middleware/mockAuth");
const checkAccess = require("../middleware/aclMiddleware");

const Account = require("../models/Account");
const {
  generateAESKey,
  encryptAESKey,
  decryptAESKey
} = require("../utils/keyExchangeUtil");

const {
  encryptData,
  decryptData
} = require("../utils/aesUtil");


// ======================================================
// 1️⃣ ACL DEMO ROUTE – MODIFY ACCOUNT (NO ENCRYPTION)
// ======================================================
router.post(
  "/account/modify",
  mockAuth,
  checkAccess("accounts", "write"),
  (req, res) => {
    res.json({
      message: "Account modified (ACL check passed)"
    });
  }
);

//

router.get(
  "/account/view",
  mockAuth,
  checkAccess("accounts", "read"),
  (req, res) => {
    res.json({ message: "Account details accessed" });
  }
);


// ======================================================
// 2️⃣ CUSTOMER CREATES ACCOUNT (HYBRID ENCRYPTION)
// ======================================================
router.post(
  "/account/create",
  mockAuth,
  checkAccess("accounts", "write"),
  async (req, res) => {
    try {
      console.log("INSIDE ACCOUNT CREATE, req.user =", req.user);

      const { balance, cardNumber } = req.body;

      if (!balance || !cardNumber) {
        return res.status(400).json({
          message: "Balance and card number are required"
        });
      }

      // 🔑 Step 1: Generate AES session key
      const aesKey = generateAESKey();

      // 🔐 Step 2: RSA encrypt + decrypt AES key (key exchange proof)
      const encryptedAESKey = encryptAESKey(aesKey);
    
      // 🔒 Step 3: Encrypt sensitive data using AES
      const encryptedBalance = encryptData(
        balance.toString(),
        aesKey
      );

      const encryptedCardNumber = encryptData(
        cardNumber.toString(),
        aesKey
      );

      // 💾 Step 4: Store encrypted data in MongoDB
      await Account.create({
        username: req.user.username,
        encryptedBalance,
        encryptedCardNumber,
        encryptedAESKey: encryptedAESKey.toString("base64")
      });

      res.json({
        message: "Account created with encrypted data",
        encryptedAESKey: encryptedAESKey.toString("base64") // demo proof
      });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);


// ======================================================
// 3️⃣ ADMIN VIEWS DECRYPTED ACCOUNT
// ======================================================
router.get(
  "/account/:username",
  mockAuth,
  checkAccess("accounts", "read"),
  async (req, res) => {
    try {
      if (req.user.role !== "ADMIN") {
        return res.status(403).json({
          message: "Access denied"
        });
      }

      const account = await Account.findOne({
        username: req.params.username
      });

      if (!account) {
        return res.status(404).json({
          message: "Account not found"
        });
      }

      // 🔑 Re-create AES session key flow (demo purpose)
      const encryptedAESKeyBuffer = Buffer.from(account.encryptedAESKey, "base64");
      const aesKey = decryptAESKey(encryptedAESKeyBuffer);
      

      // 🔓 Decrypt data
      const balance = decryptData(
        account.encryptedBalance,
        aesKey
      );

      const cardNumber = decryptData(
        account.encryptedCardNumber,
        aesKey
      );

      res.json({
        username: account.username,
        balance,
        cardNumber
      });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
