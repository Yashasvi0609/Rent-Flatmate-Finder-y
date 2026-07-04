const TenantProfile = require("../models/TenantProfile");
const Listing = require("../models/Listing");

exports.getMatches = async (req, res) => {
  try {
    const tenant = await TenantProfile.findOne({ user: req.user.id });

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: "Tenant profile not found"
      });
    }

    const listings = await Listing.find({ status: "available" });

    const results = listings.map((listing) => {
      let score = 0;
      let reasons = [];

      // Budget match
      if (listing.rent >= tenant.minBudget && listing.rent <= tenant.maxBudget) {
        score += 40;
        reasons.push("Budget matches");
      }

      // City match
      if (listing.city === tenant.preferredCity) {
        score += 30;
        reasons.push("Same city");
      }

      // Area match
      if (listing.area === tenant.preferredArea) {
        score += 20;
        reasons.push("Preferred area match");
      }

      // Availability bonus
      score += 10;

      return {
        listing,
        score,
        reasons
      };
    });

    // sort best match first
    results.sort((a, b) => b.score - a.score);

    return res.json({
      success: true,
      matches: results
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};