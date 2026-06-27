const express = require("express")
const router = express.Router()
const User = require("../models/user.js")
const passport = require("passport")

const wrapAsync = require("../utils/wrapeAsync.js");
const { saveRedirectUrl } = require("../middlewares.js");
const { signup, signupShow, signupCreate, loginShow, loginCreate, logout } = require("../controllers/user.controller.js");

router.route("/signup").get(signupShow).post(wrapAsync (signupCreate))

router.route("/login").get(loginShow).post(saveRedirectUrl, passport.authenticate("local",{
        
        failureRedirect:"/login"
    }),loginCreate)


router.get("/logout",logout)
module.exports = router;