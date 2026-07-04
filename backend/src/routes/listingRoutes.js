const express = require("express");
const router = express.Router();

const {
  createListing,
  getAllListings,
  getListingById,
  updateListing,
  deleteListing,
  markListingFilled
} = require("../controllers/listingController");

const { auth, isOwner } = require("../middleware/authMiddleware");

router.post("/create", auth, isOwner, createListing);

// Public Routes
router.get("/", getAllListings);
router.get("/:id", getListingById);
router.put("/:id", auth, isOwner, updateListing);
router.delete("/:id", auth, isOwner, deleteListing);
router.patch("/:id/fill", auth, isOwner, markListingFilled);
module.exports = router;