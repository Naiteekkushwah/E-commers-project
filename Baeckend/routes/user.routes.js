const express = require('express')
const routes =express.Router();
const {body}=require('express-validator')
const Loggined = require('../middel/user.middelware')
const usercontroler = require('../controllers/user.controllers')

routes.get('/commers',(req,res)=>{
   let accountd=req.flash("accountd")
   let create = req.flash('create')
      let validetion= req.flash('validetion')
    res.render('index',{accountd,create,validetion})
})
routes.post("/singup",[
  body("Fullname").isLength({min:6}).withMessage("Fullname is 10 correct long naame is Eanetr"),
  body("email").isEmail().isLength({min:5}).withMessage("email is 6 correcter long"),
  body('password').isLength({min:8}).withMessage('password is 4 correct')
],

usercontroler.ragisteruser
 
)
routes.post("/login",[
  body("email").isEmail().isLength({min:4}).withMessage("email is 6 correcter long"),
  body('password').isLength({min:3}).withMessage('password is 4 correct')
],

usercontroler.logineruser
 
)
routes.get('/Logout',Loggined.Loggined,usercontroler.Logout)



module.exports=routes