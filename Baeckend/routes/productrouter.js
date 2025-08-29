const express = require('express')
const routes =express.Router();
const uplode = require('../middel/multer.config')
const productmodel = require('../models/product-model')


routes.post('/product',uplode.single('image'),async function (req,res){
 req.flash('product', '✅ Product created for Naiteek only!');
 return res.redirect('/owner/owner')
})

module.exports=routes