const express = require("express");
const router = express.Router();

const mockAuth = require("../middleware/mockAuth");
const checkAccess = require("../middleware/aclMiddleware");
const User = require("../models/User");

// CUSTOMER – view own profile
router.get(
  "/users/me",
  mockAuth,
  async (req, res) => {
    try {
      const user = await User.findOne({ username: req.user.username });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({
        username: user.username,
        role: user.role,
        createdAt: user.createdAt
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// ADMIN only – create user
router.post(
  "/users",
  mockAuth,
  checkAccess("users", "write"),
  (req, res) => {
    res.json({ message: "User created (ADMIN only)" });
  }
);

// ADMIN only – view all users
router.get(
  "/users",
  mockAuth,
  checkAccess("users", "read"),
  async (req, res) => {
    try {
      const users = await User.find({}, "username role createdAt");
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
