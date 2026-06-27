const express = require("express")
const router = express.Router()

const Listing = require("../models/listing.js");
const { listingSchema } = require("../schema.js");
const ExpressError = require("../utils/expressError.js");
const {isLoggedIn } = require("../middlewares.js")
const wrapAsync = require("../utils/wrapeAsync.js");
const { index, newForm, showListings,showList, showId ,createNew, deleteListing } = require("../controllers/listings.controller.js");
const { create } = require("../models/review.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js")
const upload = multer({storage})


const joiValidation = (req, res, next) => {
    const { error } = listingSchema.validate(req.body)
    if (error) {
        throw new ExpressError(400, error.message)
    } else {
        next()
    }
}


//API


router.get(
  "/",
  wrapAsync(  
    index
))

router.get("/new",isLoggedIn , newForm);



router.post(
  "/create",isLoggedIn ,
  upload.single("image"), joiValidation,
  wrapAsync(createNew),
);





router.route("/:id").get(
 wrapAsync (showListings)
).put(
  upload.single("image"),
 joiValidation,
  wrapAsync(showList),
).delete(
 isLoggedIn ,
  wrapAsync(deleteListing),
)
router.get(
  "/:id/edit",isLoggedIn ,
  wrapAsync(showId),
);

module.exports = router