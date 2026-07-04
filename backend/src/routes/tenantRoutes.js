const express = require("express");
const router = express.Router();

const { auth, isTenant } = require("../middleware/authMiddleware");

const {
  createTenantProfile
} = require("../controllers/tenantController");

router.post("/profile", auth, isTenant, createTenantProfile);

module.exports = router;