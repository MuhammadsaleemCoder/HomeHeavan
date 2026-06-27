

const Listing = require("../models/listing.js");
const Reviews = require("../models/review");
module.exports.index = async (req, res) => {

    const listings = await Listing.findById(req.params.id);
    let newReview = new Reviews(req.body.reviews);
    newReview.author= req.user._id
    listings.reviews.push(newReview);
    await newReview.save();
    await listings.save();

    res.redirect(`/listings/${listings.id}`);
  }


module.exports.deleteData=async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    Reviews.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
  }