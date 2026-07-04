const express = require("express");

const router = express.Router();

const { register, login } = require("../controllers/authController");

const {
  auth,
  isTenant,
} = require("../middleware/authMiddleware");

router.post("/register", register);

router.post("/login", login);

// Protected Route
router.get("/profile", auth, isTenant, (req, res) => {
  res.json({
    success: true,
    message: "Welcome Tenant",
    user: req.user,
  });
});

module.exports = router;