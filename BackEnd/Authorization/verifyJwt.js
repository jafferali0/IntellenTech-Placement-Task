const jwt = require("jsonwebtoken");
const { getSecret } = require("./createJwt.js");

// Function to verify a JWT
function verifyJwt(token) {
  try {
    console.log(getSecret(), ".........");
    const decoded = jwt.verify(token, getSecret());

    return { valid: true, expired: false, decoded };
  } catch (error) {
    console.log(error, "error....................");
    if (error.name === "TokenExpiredError") {
      return { valid: false, expired: true, decoded: null };
    }
    return { valid: false, expired: false, decoded: null };
  }
}

module.exports = verifyJwt;
