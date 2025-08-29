const {validationResult}=require('express-validator')
const bcrypt = require("bcrypt")
const JWT = require('jsonwebtoken')
const usermodel = require("../models/user.model")
const generattoken = require('../utils/generattoken')

module.exports.ragisteruser=async(req,res,next)=>{
  const erroar = validationResult(req);
  if(!erroar.isEmpty()){
  req.flash('validetion', '⚠️ Please fill out all required fields.');
  return res.redirect('/E-/commers')
  }
   const {Fullname,email,password}=req.body;
const userfound = await usermodel.findOne({email:email},{password:password},{Fullname:Fullname});
   if (userfound) {
    req.flash('create','user olrady registered')
     return res.redirect('/E-/commers')
   }

   const hasepassword = await bcrypt.hash(password,10)

  const user= await usermodel.create({
        Fullname:Fullname,
    email:email,
    password:hasepassword,
   })
    const token = generattoken.genarattoken(user)
res.cookie('token',token)
  req.flash('create', '🙌 Registration complete! You can now log in.');
   res.redirect('/E-/commers')
}
module.exports.logineruser=async(req,res,next)=>{

  const erroar = validationResult(req);

  if(!erroar.isEmpty()){
 req.flash('validetion', '⚠️ Please fill out all required fields.');
  return res.redirect('/E-/commers')
  }

   const {email,password}=req.body;
   console.log(req.body);
   
 const user = await usermodel.findOne({email}).select('+password')
if(!user){
 req.flash('validetion', '❌ User is not registered. Please sign up first.');
  return res.redirect('/E-/commers')
}
const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
   req.flash('validetion', '❌ User is not registered. Please sign up first.');
  return res.redirect('/E-/commers')
    }

     const token = generattoken.genarattoken(user)
res.cookie('token',token)
res.redirect('/') 
}
module.exports.Logout=async(req,res,next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.redirect('/E-/commers');
    }
    await usermodel.findByIdAndDelete(req.user._id);
    res.clearCookie('token');
    req.flash('accountd', '✅ Account deleted successfully.');
    res.redirect('/E-/commers');
  } catch (error) {
     req.flash('add', '❌ Logout failed. Please try again.');
  res.redirect('/'); 

  }
};