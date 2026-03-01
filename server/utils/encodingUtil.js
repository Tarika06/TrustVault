// Base64 Encoding
function encodeBase64(data) {
  return Buffer.from(data).toString("base64");
}

// Base64 Decoding
function decodeBase64(encodedData) {
  return Buffer.from(encodedData, "base64").toString("utf8");
}

module.exports = { encodeBase64, decodeBase64 };
