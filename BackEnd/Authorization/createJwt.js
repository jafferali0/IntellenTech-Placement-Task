const jwt = require("jsonwebtoken");
const crypto = require("crypto");
let SECRET_KEY = null;

function generateSecretKeyBase64() {
  return crypto.randomBytes(32).toString("base64");
}

function createJwt(payload, expiresIn = "1h") {
  SECRET_KEY = generateSecretKeyBase64();
  console.log(SECRET_KEY);

  try {
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn });
    return token;
  } catch (error) {
    console.error("Error generating token:", error.message);
    return null;
  }
}

function getSecret() {
    return SECRET_KEY;
}

module.exports = { createJwt, getSecret };
