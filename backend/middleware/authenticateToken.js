const jwt = require("jsonwebtoken");

// This middleware protects the routes.
// The frontend must send the token in the headers like this:
// Authorization: Bearer <token>
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  // "Bearer abc123" -> split by space -> ["Bearer", "abc123"] -> index 1
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).jsend.fail({ message: "Token Not Provided" });
  }

  try {
    // verify throws an error if the token is wrong or expired
    const user = jwt.verify(token, process.env.JWT_SECRET);
    req.user = user; // now every controller can use req.user.id
    next();
  } catch (error) {
    return res.status(401).jsend.fail({ message: "Invalid Token Or Expired" });
  }
};

module.exports = authenticateToken;
