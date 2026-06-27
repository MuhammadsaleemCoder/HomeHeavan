const mongoose = require("mongoose");
const Reviews = require("./review")

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: String,
    url: String,
    // default:
    //   "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    // set: (v) =>
    //   v === ""
    //     ? "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    //     : v,
  },
  price: Number,
  location: String,
  country: String,
  reviews:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Review"
  }],
  owner:{
     type:mongoose.Schema.Types.ObjectId,
     ref:"User"
  }
});

listingSchema.post("findOneAndDelete", async function(listings) {
    if(listings.reviews ){
      // await  mongoose.model("Review").deleteMany({_id:{$in:listings.reviews}})
      await Reviews.deleteMany({_id:{$in:listings.reviews}})
    }
})

const Listing = mongoose.model("listing", listingSchema);
module.exports = Listing;

