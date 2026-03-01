const express = require("express");
const router = express.Router();
const authorize = require("../middleware/authorize");
const mockAuth = require("../middleware/mockAuth");

router.use(mockAuth);

router.get(
  "/dashboard",
  authorize(["ADMIN"]),
  (req, res) => {
    res.json({ message: "Welcome Admin" });
  }
);

module.exports = router;
