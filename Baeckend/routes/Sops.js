const express = require('express')
const routes =express.Router();
const middel = require('../middel/user.middelware');
const productmodel = require('../models/product-model')
const usermodel =require('../models/user.model')


routes.get('/',middel.Loggined,async(req,res)=>{
const products = await productmodel.find()
const add = req.flash('addcart')
    res.render('Sopes',{products,add})
})
routes.get('/Cart',middel.Loggined,async function (req,res){
const user = await usermodel.findOne({_id:req.user._id}).populate("cart");
const bill =20
  res.render('Cart',{user,bill})

})
routes.get('/addtocart/:productid',middel.Loggined,async function(req,res){
const user = await usermodel.findOne({_id:req.user._id})
   user.cart.push(req.params.productid);
   await user.save();
   req.flash('addcart','add to cart')
   res.redirect('/')
})
routes.get('/allproduct',middel.Loggined, async (req, res) => {
  const products = await productmodel.find({});
  res.render('allproduct',{products})
});
routes.get('/new-collection',middel.Loggined, async (req, res) => {
  const products = await productmodel.find({ isNewCollection: true });
   res.render('newproduct',{products})
});
routes.get('/discounted',middel.Loggined, async (req, res) => {
  const products = await productmodel.find({ discount: { $gt: 0 } });
   res.render('Discountproduct',{products})
});
module.exports=routes