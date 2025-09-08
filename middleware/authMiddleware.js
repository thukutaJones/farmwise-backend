const jwt = require("jsonwebtoken");

exports.authorize = (allowedRoles) => {
  return (req, res, next) => {
    const token = req.header("Authorization")?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        status: "failed",
        message: "Access Denied. No token provided.",
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      console.log(decoded)
      console.log(allowedRoles)

      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          status: "failed",
          message: "Forbidden. You do not have access to this route.",
        });
      }

      next();
    } catch (error) {
      res.status(400).json({ status: "failed", message: "Invalid token." });
    }
  };
};

