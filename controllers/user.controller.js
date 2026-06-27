
module.exports.signupShow= (req,res)=>{
    res.render("user/signup")
}

module.exports.signupCreate =async(req,res)=>{
    
    try{
    const {username,password , email} = req.body;
    const newUser =await new User({username,email})
    const registeredUser = await User.register(newUser,password)
    req.login(registeredUser,(err)=>{
        if(err){
        return next(err)
   }
    
    req.flash("success","User Registered Successfully!")
    res.redirect("/listings")
 })
    }catch(error){
        req.flash("error",error.message)
        res.redirect("/signup")
    }

}


module.exports.loginShow =(req,res)=>{
    res.render("user/login")
}

module.exports.loginCreate =async(req,res)=>{
        req.flash("success","Welcome back HomeHaven")
        let redirectUrl = res.locals.redirectUrl || "/listings"
        res.redirect(redirectUrl)

}


module.exports.logout=(req,res,next)=>{
    req.logOut((err)=>{
        if(err){
        return next(err)}
        req.flash("success","You are successfully logout"),
        res.redirect("/listings")
    },
      )
    
}