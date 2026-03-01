const express = require("express");
const router = express.Router();

const mockAuth = require("../middleware/mockAuth");
const { encodeBase64, decodeBase64 } = require("../utils/encodingUtil");

// Encode data
router.post("/encode", mockAuth, (req, res) => {
  const { data } = req.body;

  if (!data) {
    return res.status(400).json({ message: "Data is required" });
  }

  const encoded = encodeBase64(data);

  res.json({
    original: data,
    encoded
  });
});

// Decode data
router.post("/decode", mockAuth, (req, res) => {
  const { encodedData } = req.body;

  if (!encodedData) {
    return res.status(400).json({ message: "Encoded data is required" });
  }

  const decoded = decodeBase64(encodedData);

  res.json({
    encoded: encodedData,
    decoded
  });
});

module.exports = router;
