const express = require("express")
const router = express.Router({ mergeParams: true })

const Reviews = require("../models/review");
const { listingSchema } = require("../schema.js");
const { reviewSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapeAsync.js");
const ExpressError = require("../utils/expressError.js");
const {isLoggedIn, isReviewAuthor} = require("../middlewares.js");
const { index, deleteData } = require("../controllers/review.controller.js");



const joiValidationReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body.reviews);
  if (error) {
    throw new ExpressError(400, error.message);
  } else {
    next();
  }
};

//Reviews

router.post(
  "/",
  isLoggedIn,
  joiValidationReview,
  wrapAsync(index),
);

router.delete(
  "/:reviewId",isLoggedIn,isReviewAuthor,
  wrapAsync(deleteData),
);

module.exports = router;