const crypto = require("crypto");
const { publicKey, privateKey } = require("./rsaUtil");

function generateAESKey() {
  return crypto.randomBytes(32); // 256-bit
}

function encryptAESKey(aesKey) {
  return crypto.publicEncrypt(publicKey, aesKey);
}

function decryptAESKey(encryptedKey) {
  return crypto.privateDecrypt(privateKey, encryptedKey);
}

module.exports = {
  generateAESKey,
  encryptAESKey,
  decryptAESKey
};
