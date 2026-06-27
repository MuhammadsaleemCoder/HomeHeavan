const Listing = require("../models/listing");




module.exports.index= async (req, res, next) => {
    const result = await Listing.find({});

    res.render("listings/index", { result});
    
  }

module.exports.newForm = (req, res) => {
 
  res.render("listings/new");
}

module.exports.showListings=(async (req, res, next) => {
    const { id } = req.params;
    const data = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");


    if(!data){
       req.flash("error","Listing does'not exist")
       return res.redirect("/listings")
    }
    // const result = await Listing.findById(req.params.id);
    // res.render("views/listings/index", { result });
    // res.json(result);

    res.render("listings/show", { data });
  })


module.exports.createNew = async (req, res, next) => {
  // console.log(req.body);
  // console.log(req.file);
console.log("CREATE ROUTE HIT");
  console.log(new Date().toISOString());  
  const data = new Listing(req.body);

  data.owner = req.user._id;

  if (req.file) {
    data.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  await data.save();

  req.flash("success", "Successfully created");
  res.redirect("/listings");
};


module.exports.showId =async (req, res) => {
    const data = await Listing.findById(req.params.id);
    console.log(data);
    res.render("listings/edit", { data });
  }


  module.exports.showList=async (req, res) => {
    const data = await Listing.findByIdAndUpdate(req.params.id, req.body);
    if(req.file){
      data.image = {
        url:req.file.path,
        filename:req.file.filename
      }
    }
    await data.save()
    res.redirect(`/listings/${data.id}`);
  }

module.exports.deleteListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  // Validate ownership
  if (!listing.owner.equals(req.user._id)) {
    req.flash("error", "You don't have permission to delete this listing");
    return res.redirect(`/listings/${id}`);
  }

  await Listing.findByIdAndDelete(id);
  req.flash("success", "Successfully deleted");
  res.redirect("/listings");
};  