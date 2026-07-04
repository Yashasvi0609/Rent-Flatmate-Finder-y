const Listing = require("../models/Listing");

exports.createListing = async (req, res) => {
  try {
    const {
      title,
      description,
      city,
      area,
      rent,
      deposit,
      genderPreference,
      availableFrom,
      amenities,
      images
    } = req.body;

    // Validation
    if (!title || !city || !area || !rent) {
      return res.status(400).json({
        success: false,
        message: "Title, City, Area and Rent are required"
      });
    }

    if (rent <= 0) {
      return res.status(400).json({
        success: false,
        message: "Rent must be greater than 0"
      });
    }

    const listing = await Listing.create({
      owner: req.user.id,
      title,
      description,
      city,
      area,
      rent,
      deposit,
      genderPreference,
      availableFrom,
      amenities,
      images
    });

    return res.status(201).json({
      success: true,
      message: "Listing Created Successfully",
      listing
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};
exports.getAllListings = async (req, res) => {
  try {

    const listings = await Listing.find({ status: "available" })
      .populate("owner", "fullName email phone");

    return res.status(200).json({
      success: true,
      total: listings.length,
      listings
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};
exports.getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate("owner", "fullName email phone");

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found"
      });
    }

    return res.status(200).json({
      success: true,
      listing
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};
exports.updateListing = async (req, res) => {
  try {

    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found"
      });
    }

    // Owner check
    if (listing.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }

    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, 
        runValidators: true
      }
    );

    return res.status(200).json({
      success: true,
      message: "Listing Updated Successfully",
      listing: updatedListing
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};
exports.deleteListing = async (req, res) => {
  try {

    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found"
      });
    }

    if (listing.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }

    await Listing.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Listing Deleted Successfully"
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};
exports.markListingFilled = async (req, res) => {
  try {

    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found"
      });
    }

    // Sirf owner hi mark kar sakta hai
    if (listing.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized"
      });
    }

    listing.status = "filled";

    await listing.save();

    return res.status(200).json({
      success: true,
      message: "Listing marked as filled",
      listing
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};