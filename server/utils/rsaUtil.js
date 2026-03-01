const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const publicKeyPath = path.join(__dirname, "../keys/public.pem");
const privateKeyPath = path.join(__dirname, "../keys/private.pem");

if (!fs.existsSync(publicKeyPath) || !fs.existsSync(privateKeyPath)) {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: "pkcs1",
      format: "pem"
    },
    privateKeyEncoding: {
      type: "pkcs1",
      format: "pem"
    }
  });

  fs.mkdirSync(path.join(__dirname, "../keys"), { recursive: true });
  fs.writeFileSync(publicKeyPath, publicKey);
  fs.writeFileSync(privateKeyPath, privateKey);
}

const publicKey = fs.readFileSync(publicKeyPath, "utf8");
const privateKey = fs.readFileSync(privateKeyPath, "utf8");

module.exports = { publicKey, privateKey };
