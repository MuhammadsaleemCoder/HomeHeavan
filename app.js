const express = require("express");

const app = express();
const ejs = require("ejs");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const mongoose = require("mongoose");
const wrapAsync = require("./utils/wrapeAsync.js");
const ExpressError = require("./utils/expressError.js");
const session = require("express-session")




const listingRouter = require("./routes/listings.routes")
const reviewRouter = require("./routes/reviews.routes")
const flash = require('connect-flash');
const passport = require("passport")
const LocalStrategy = require("passport-local")
const User  = require("./models/user.js")
const userRouter = require("./routes/user.routes.js")




const sessionOption  =({
  secret:"s@mthingwriting@",
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now()+1000*60*60*24*3,
    maxAge:1000*60*60*24*3,
    httpOnly:true
  }

})



app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));
app.engine("ejs", ejsMate);



app.use(session( sessionOption))

const dbs = async () => {
  await mongoose.connect(process.env.MONGO_URL);
}
dbs()
  .then(() => {
    console.log("Database is connected successfully");
    
  })
  .catch((err) => {
    console.log(err);
  });

  
  app.use(passport.initialize())
  app.use(passport.session())
  passport.use(new LocalStrategy(User.authenticate()))
  passport.serializeUser(User.serializeUser())
  passport.deserializeUser(User.deserializeUser())

app.use(flash())

  app.use((req,res,next)=>{
    res.locals.success = req.flash("success")
    res.locals.error = req.flash("error")
    res.locals.currUser = req.user
    next()
  })

  app.get("/demo",async(req,res)=>{
    const fakeUser = new User({
      email:"saleem@gmail.com",
      username:"saleem"
    })
    const regUser=await User.register(fakeUser,"Password")
    console.log(regUser)
  })

  app.use("/listings",listingRouter) 
  app.use("/listings/:id/reviews",reviewRouter)
  app.use("/",userRouter)

// app.get("/testing", async (req, res) => {
//   const added = new Listing({
//     title: "Luxury Beach House",
//     description: "Modern beach house just a few steps from the ocean.",
//     image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg",
//     price: 250,
//     location: "Karachi",
//     country: "Pakistan",
//   });

//   await added.save().then(() => {
//     console.log("schema added");
//   });
// });

app.use((req, res, next) => {
  console.log("404 hit");
  next(new ExpressError(404, "Page not found"));
});

app.use((err, req, res, next) => {
  const { statusCode = 400, message = "Page not found" } = err;
  // res.status(statusCode).send(message);
  res.render("error", { message });
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
