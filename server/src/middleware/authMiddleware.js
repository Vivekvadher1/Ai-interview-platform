const jwt = require("jsonwebtoken");

const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    let token;

    // Check authorization header

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization?.split(" ")[1];

      // Verify token

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to request

      req.user = await User.findById(decoded.id).select("-password");

      next();
    } else {
      res.status(401).json({
        message: "Not authorized, no token",
      });
    }
  } catch (error) {
    console.log(error);

    res.status(401).json({
      message: "Not authorized",
    });
  }
};

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401);
      throw new Error("Not Authenticated");
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403);
      throw new Error(`Oops you are not authorized to access this resource`);
    }

    next();
  };
};

module.exports = {
  protect,
  authorizeRoles,
};
