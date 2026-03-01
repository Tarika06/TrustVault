const crypto = require("crypto");
const { privateKey, publicKey } = require("./rsaUtil");

// Create digital signature
function signData(data) {
  const hash = crypto
    .createHash("sha256")
    .update(data)
    .digest("hex");

  const signature = crypto.sign(
    "sha256",
    Buffer.from(hash),
    privateKey
  );

  return {
    hash,
    signature: signature.toString("base64")
  };
}

// Verify digital signature
function verifySignature(data, signature) {
  const hash = crypto
    .createHash("sha256")
    .update(data)
    .digest("hex");

  return crypto.verify(
    "sha256",
    Buffer.from(hash),
    publicKey,
    Buffer.from(signature, "base64")
  );
}

module.exports = { signData, verifySignature };
