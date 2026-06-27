const joi = require("joi");
const ExpressError = require("./utils/expressError.js")
module.exports.listingSchema = joi.object({
       title: joi.string().required(),
      description: joi.string().required(),
      location: joi.string().required(),
      country: joi.string().required(),
      price: joi.number().required().min(0),


});


module.exports.reviewSchema= joi.object({
      comments:joi.string().required(),
      rating:joi.number().required().min(1).max(5)
})





