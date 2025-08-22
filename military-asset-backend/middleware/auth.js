const jwt = require("jsonwebtoken");

module.exports = function authMiddleware(req, res, next) {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Ensure we always attach id and role (and base if present)
    req.user = {
      id: decoded.id,
      role: decoded.role,
      base: decoded.base || null,
    };
    
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token is not valid" });
  }
};
