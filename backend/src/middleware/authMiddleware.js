const jwt = require("jsonwebtoken");

// Verify JWT
exports.auth = async (req, res, next) => {
  try {
    const token =
      req.body.token ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token Missing",
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid Token",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Authentication Failed",
    });
  }
};

// Only Owner
exports.isOwner = (req, res, next) => {
  if (req.user.role !== "owner") {
    return res.status(403).json({
      success: false,
      message: "Only Owner can access this route",
    });
  }
  next();
};

// Only Tenant
exports.isTenant = (req, res, next) => {
  if (req.user.role !== "tenant") {
    return res.status(403).json({
      success: false,
      message: "Only Tenant can access this route",
    });
  }
  next();
};

// Only Admin
exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Only Admin can access this route",
    });
  }
  next();
};