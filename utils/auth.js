const jwt = require('jsonwebtoken');
 
const secret = process.env.JWT_SECRET;

function auth (req, res, next) {
  let token = req.headers.authorization;

  if (token) {
    token = token.split(" ").pop().trim();
  }

  if (!token) {
    return res.status(401).json({ message: "access denied!" });
  }

  try {
      const decoded = jwt.verify(token, secret, { maxAge: "7d" });

    // Correct way
    req.user = decoded.data;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token!" });
  }
};

module.exports=auth;